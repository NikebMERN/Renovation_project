<?php
declare(strict_types=1);

/**
 * Quote form handler. Emails the business owner when a visitor requests a quote.
 * Uses SMTP when QUOTE_SMTP_* is set, otherwise PHP mail() on the host.
 */

ini_set('display_errors', '0');
header_remove('X-Powered-By');
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: strict-origin-when-cross-origin');

const DEFAULT_TO = 'Info@thesamuelsolution.com';
const DEFAULT_CC = 'Thesamuelsolution@gmail.com';
const DEFAULT_FROM = 'Info@thesamuelsolution.com';
const FROM_NAME = 'The Samuel Solution';

function load_dotenv(string $path): void
{
    if (!is_readable($path)) {
        return;
    }
    $lines = file($path, FILE_IGNORE_NEW_LINES);
    if ($lines === false) {
        return;
    }
    foreach ($lines as $line) {
        $line = trim($line);
        if ($line === '' || str_starts_with($line, '#')) {
            continue;
        }
        $split = strpos($line, '=');
        if ($split === false) {
            continue;
        }
        $key = trim(substr($line, 0, $split));
        $value = trim(substr($line, $split + 1));
        if ($key === '' || getenv($key) !== false) {
            continue;
        }
        $quoted = strlen($value) >= 2 && ($value[0] === '"' || $value[0] === "'") && $value[strlen($value) - 1] === $value[0];
        if ($quoted) {
            $value = substr($value, 1, -1);
        }
        putenv($key . '=' . $value);
        $_ENV[$key] = $value;
    }
}

load_dotenv(__DIR__ . '/.env');

function env_value(string $key, string $fallback): string
{
    $value = getenv($key);
    if ($value === false || trim($value) === '') {
        return $fallback;
    }
    return trim($value);
}

function respond(int $status, array $payload): void
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

function clean_header(string $value): string
{
    return trim(preg_replace('/\s+/', ' ', str_replace(["\r", "\n"], ' ', $value)) ?? '');
}

function read_input(): array
{
    $raw = file_get_contents('php://input');
    if ($raw === false) {
        $raw = '';
    }
    if (strlen($raw) > 20000) {
        respond(413, ['ok' => false, 'error' => 'That request is too large.']);
    }
    $contentType = $_SERVER['CONTENT_TYPE'] ?? '';
    if (stripos($contentType, 'application/json') !== false && $raw !== '') {
        $decoded = json_decode($raw, true);
        return is_array($decoded) ? $decoded : [];
    }
    return $_POST;
}

function field(array $data, string $key): string
{
    if (!isset($data[$key]) || !is_scalar($data[$key])) {
        return '';
    }
    return trim((string) $data[$key]);
}

function valid_phone(string $phone): bool
{
    return preg_match('/^(?:\+1[\s.-]?)?(?:\(?\d{3}\)?[\s.-]?)\d{3}[\s.-]?\d{4}$/', $phone) === 1;
}

function formspree_endpoint(): string
{
    $value = env_value('FORMSPREE_FORM_ID', '');
    if ($value === '' || preg_match('/PASTE|your_form|TODO|example/i', $value) === 1) {
        return '';
    }
    if (preg_match('#^https://formspree\\.io/f/[A-Za-z0-9]+$#', $value) === 1) {
        return $value;
    }
    if (preg_match('/^[A-Za-z0-9]+$/', $value) === 1) {
        return 'https://formspree.io/f/' . $value;
    }
    return '';
}

function send_formspree(string $url, array $payload): void
{
    $body = json_encode($payload, JSON_UNESCAPED_UNICODE);
    if ($body === false) {
        throw new RuntimeException('Could not encode the quote.');
    }
    $context = stream_context_create([
        'http' => [
            'method' => 'POST',
            'header' => "Accept: application/json\r\nContent-Type: application/json\r\n",
            'content' => $body,
            'timeout' => 15,
            'ignore_errors' => true,
        ],
    ]);
    $result = file_get_contents($url, false, $context);
    $status = 0;
    if (isset($http_response_header[0]) && preg_match('/\s(\d{3})\s/', $http_response_header[0], $match) === 1) {
        $status = (int) $match[1];
    }
    if ($result === false || $status < 200 || $status >= 300) {
        throw new RuntimeException('Formspree rejected the quote (' . $status . ').');
    }
}

function build_message(string $name, string $phone, string $email, string $service, string $message): string
{
    return implode("\n", [
        'New project quote',
        'The Samuel Solution website',
        '',
        'Name: ' . $name,
        'Phone: ' . $phone,
        'Email: ' . $email,
        'Service: ' . $service,
        '',
        'Project details:',
        $message,
        '',
        'Reply to this email to reach the customer.',
    ]);
}

function smtp_read($socket): string
{
    $data = '';
    while (!feof($socket)) {
        $line = fgets($socket, 1024);
        if ($line === false) {
            break;
        }
        $data .= $line;
        if (preg_match('/^\d{3} /', $line) === 1) {
            break;
        }
    }
    return $data;
}

function smtp_expect($socket, array $ok): string
{
    $response = smtp_read($socket);
    $code = (int) substr($response, 0, 3);
    if (!in_array($code, $ok, true)) {
        throw new RuntimeException('SMTP refused the message (' . $code . ').');
    }
    return $response;
}

function smtp_command($socket, string $command, array $ok): string
{
    if (fwrite($socket, $command . "\r\n") === false) {
        throw new RuntimeException('SMTP connection closed.');
    }
    return smtp_expect($socket, $ok);
}

function smtp_send(array $recipients, string $from, string $data): void
{
    $host = env_value('QUOTE_SMTP_HOST', '');
    $port = (int) env_value('QUOTE_SMTP_PORT', '587');
    $user = getenv('QUOTE_SMTP_USER');
    $pass = getenv('QUOTE_SMTP_PASS');
    $user = $user === false ? '' : $user;
    $pass = $pass === false ? '' : $pass;
    if ($host === '' || $port < 1) {
        throw new RuntimeException('SMTP is not configured.');
    }

    $scheme = $port === 465 ? 'ssl' : 'tcp';
    $socket = stream_socket_client(
        $scheme . '://' . $host . ':' . $port,
        $errno,
        $errstr,
        20,
        STREAM_CLIENT_CONNECT,
        stream_context_create([
            'ssl' => [
                'verify_peer' => true,
                'verify_peer_name' => true,
            ],
        ])
    );
    if ($socket === false) {
        throw new RuntimeException('Could not reach the mail server.');
    }
    stream_set_timeout($socket, 20);

    try {
        smtp_expect($socket, [220]);
        smtp_command($socket, 'EHLO thesamuelsolution.com', [250]);
        if ($port === 587) {
            smtp_command($socket, 'STARTTLS', [220]);
            $crypto = stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT);
            if ($crypto !== true) {
                throw new RuntimeException('Could not start a secure mail connection.');
            }
            smtp_command($socket, 'EHLO thesamuelsolution.com', [250]);
        }
        if ($user !== '' && $pass !== '') {
            smtp_command($socket, 'AUTH LOGIN', [334]);
            smtp_command($socket, base64_encode($user), [334]);
            smtp_command($socket, base64_encode($pass), [235]);
        }
        smtp_command($socket, 'MAIL FROM:<' . $from . '>', [250]);
        foreach ($recipients as $recipient) {
            smtp_command($socket, 'RCPT TO:<' . $recipient . '>', [250, 251]);
        }
        smtp_command($socket, 'DATA', [354]);
        $normalized = str_replace(["\r\n", "\r"], "\n", $data);
        $lines = explode("\n", $normalized);
        foreach ($lines as $index => $line) {
            if (isset($line[0]) && $line[0] === '.') {
                $lines[$index] = '.' . $line;
            }
        }
        if (fwrite($socket, implode("\r\n", $lines) . "\r\n.\r\n") === false) {
            throw new RuntimeException('SMTP connection closed.');
        }
        smtp_expect($socket, [250]);
        smtp_command($socket, 'QUIT', [221]);
    } finally {
        fclose($socket);
    }
}

function deliver(string $to, string $cc, string $from, string $replyTo, string $subject, string $body): void
{
    $headers = [
        'Date: ' . date(DATE_RFC2822),
        'From: ' . FROM_NAME . ' <' . $from . '>',
        'To: ' . $to,
        'Reply-To: ' . $replyTo,
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: 8bit',
    ];
    if ($cc !== '' && strcasecmp($cc, $to) !== 0) {
        $headers[] = 'Cc: ' . $cc;
    }
    $raw = implode("\r\n", $headers) . "\r\nSubject: " . $subject . "\r\n\r\n" . $body;

    $smtpHost = env_value('QUOTE_SMTP_HOST', '');
    if ($smtpHost !== '') {
        $recipients = [$to];
        if ($cc !== '' && strcasecmp($cc, $to) !== 0) {
            $recipients[] = $cc;
        }
        smtp_send($recipients, $from, $raw);
        return;
    }

    $extra = [
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'From: ' . FROM_NAME . ' <' . $from . '>',
        'Reply-To: ' . $replyTo,
    ];
    if ($cc !== '' && strcasecmp($cc, $to) !== 0) {
        $extra[] = 'Cc: ' . $cc;
    }
    $sent = mail($to, $subject, $body, implode("\r\n", $extra));
    if ($sent !== true) {
        throw new RuntimeException('The host mail program rejected the message.');
    }
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(405, ['ok' => false, 'error' => 'Send the quote form to submit a request.']);
}

$data = read_input();
if (field($data, 'company_website') !== '') {
    respond(200, ['ok' => true]);
}

$name = clean_header(field($data, 'name'));
$phone = clean_header(field($data, 'phone'));
$email = clean_header(field($data, 'email'));
$service = clean_header(field($data, 'service'));
$message = field($data, 'message');
$message = trim(str_replace("\0", '', $message));

$errors = [];
if (strlen($name) < 2 || strlen($name) > 80) {
    $errors['name'] = 'Enter a name between 2 and 80 characters.';
}
if (!valid_phone($phone)) {
    $errors['phone'] = 'Enter a valid US phone number.';
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 120) {
    $errors['email'] = 'Enter a valid email address.';
}
if ($service === '' || strlen($service) > 80) {
    $errors['service'] = 'Choose a service.';
}
if (strlen($message) < 10 || strlen($message) > 1000) {
    $errors['message'] = 'Enter a message between 10 and 1000 characters.';
}
if ($errors !== []) {
    respond(422, ['ok' => false, 'errors' => $errors]);
}

$to = env_value('QUOTE_TO', DEFAULT_TO);
$cc = env_value('QUOTE_CC', DEFAULT_CC);
$from = env_value('QUOTE_FROM', DEFAULT_FROM);
foreach (['to' => $to, 'from' => $from] as $label => $address) {
    if (!filter_var($address, FILTER_VALIDATE_EMAIL)) {
        error_log('Quote mail ' . $label . ' address is invalid.');
        respond(500, ['ok' => false, 'error' => 'The quote inbox is not configured.']);
    }
}
if ($cc !== '' && !filter_var($cc, FILTER_VALIDATE_EMAIL)) {
    $cc = '';
}

$subject = 'New project quote: ' . $service . ' from ' . $name;
$body = build_message($name, $phone, $email, $service, $message);

$formspree = formspree_endpoint();
if ($formspree !== '') {
    try {
        send_formspree($formspree, [
            'name' => $name,
            'email' => $email,
            'phone' => $phone,
            'service' => $service,
            'message' => $message,
            '_replyto' => $email,
            '_subject' => $subject,
        ]);
        respond(200, ['ok' => true]);
    } catch (Throwable $error) {
        error_log('Formspree failed, sending by mail: ' . $error->getMessage());
    }
}

try {
    deliver($to, $cc, $from, $email, $subject, $body);
} catch (Throwable $error) {
    error_log('Quote mail failed: ' . $error->getMessage());
    respond(500, ['ok' => false, 'error' => 'We could not email your request. Please call (415) 940-1598.']);
}

respond(200, ['ok' => true]);
