import { quoteSchema } from "@/lib/quote-schema";

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return Response.json(
      { ok: false, message: "Invalid request." },
      { status: 400 },
    );
  }

  const parsed = quoteSchema.safeParse(payload);

  if (!parsed.success) {
    return Response.json(
      { ok: false, message: "Please check the form and try again." },
      { status: 400 },
    );
  }

  return Response.json({
    ok: true,
    message:
      "Thanks. Your request was received. Email delivery is not connected yet.",
  });
}
