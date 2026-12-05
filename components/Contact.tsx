"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/data/site";
import { quoteSchema, quoteServiceOptions, type QuoteInput } from "@/lib/quote-schema";

const fieldClass =
  "mt-1.5 w-full rounded-md border border-white/15 bg-charcoal px-3 py-2.5 text-white outline-none transition placeholder:text-silver/70 focus:border-gold focus-visible:ring-2 focus-visible:ring-gold/70";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [qrLoaded, setQrLoaded] = useState(false);
  const statusRef = useRef<HTMLParagraphElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuoteInput>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      service: "" as QuoteInput["service"],
      message: "",
    },
  });

  useEffect(() => {
    if (!serverMessage) return;
    statusRef.current?.scrollIntoView({ block: "center" });
    statusRef.current?.focus();
  }, [serverMessage]);

  const onSubmit = async (values: QuoteInput) => {
    setStatus("idle");
    setServerMessage("");

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await response.json()) as { ok?: boolean; message?: string };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setServerMessage(data.message ?? "Something went wrong. Please call us.");
        return;
      }

      setStatus("success");
      setServerMessage(data.message ?? "Thanks. Your request was received.");
      reset();
    } catch {
      setStatus("error");
      setServerMessage("Something went wrong. Please call us.");
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 bg-charcoal py-20 sm:py-28">
      <Container>
        <SectionHeading
          title="Get a Free Quote"
          subtitle="Tell us about the job and we will follow up."
          align="center"
          className="mb-10 sm:mb-14"
        />

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(16rem,0.7fr)]">
          <motion.form
            noValidate
            className="rounded-xl border border-white/10 bg-surface p-5 sm:p-8"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            onSubmit={handleSubmit(onSubmit)}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm text-silver">
                Name
                <input
                  className={fieldClass}
                  autoComplete="name"
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? "quote-name-error" : undefined}
                  {...register("name")}
                />
                {errors.name ? (
                  <span id="quote-name-error" className="mt-1 block text-sm text-[#ffb4b4]">
                    {errors.name.message}
                  </span>
                ) : null}
              </label>

              <label className="block text-sm text-silver">
                Phone
                <input
                  className={fieldClass}
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  aria-invalid={errors.phone ? true : undefined}
                  aria-describedby={errors.phone ? "quote-phone-error" : undefined}
                  {...register("phone")}
                />
                {errors.phone ? (
                  <span id="quote-phone-error" className="mt-1 block text-sm text-[#ffb4b4]">
                    {errors.phone.message}
                  </span>
                ) : null}
              </label>

              <label className="block text-sm text-silver sm:col-span-2">
                Email
                <input
                  className={fieldClass}
                  type="email"
                  autoComplete="email"
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={errors.email ? "quote-email-error" : undefined}
                  {...register("email")}
                />
                {errors.email ? (
                  <span id="quote-email-error" className="mt-1 block text-sm text-[#ffb4b4]">
                    {errors.email.message}
                  </span>
                ) : null}
              </label>

              <label className="block text-sm text-silver sm:col-span-2">
                Service
                <select
                  className={fieldClass}
                  aria-invalid={errors.service ? true : undefined}
                  aria-describedby={errors.service ? "quote-service-error" : undefined}
                  {...register("service")}
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {quoteServiceOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.service ? (
                  <span id="quote-service-error" className="mt-1 block text-sm text-[#ffb4b4]">
                    {errors.service.message}
                  </span>
                ) : null}
              </label>

              <label className="block text-sm text-silver sm:col-span-2">
                Message
                <textarea
                  className={`${fieldClass} min-h-32 resize-y`}
                  aria-invalid={errors.message ? true : undefined}
                  aria-describedby={errors.message ? "quote-message-error" : undefined}
                  {...register("message")}
                />
                {errors.message ? (
                  <span id="quote-message-error" className="mt-1 block text-sm text-[#ffb4b4]">
                    {errors.message.message}
                  </span>
                ) : null}
              </label>
            </div>

            {serverMessage ? (
              <p
                ref={statusRef}
                tabIndex={-1}
                role="status"
                className={`mt-6 text-sm outline-none ${status === "error" ? "text-[#ffb4b4]" : "text-gold"}`}
              >
                {serverMessage}
              </p>
            ) : null}

            <Button
              type="submit"
              className="mt-6 w-full sm:w-auto"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending..." : "Request a Quote"}
            </Button>
          </motion.form>

          <aside className="space-y-4 rounded-xl border border-white/10 bg-surface p-5 sm:p-6">
            <h3 className="font-display text-2xl text-white">Talk with Samuel</h3>
            <Button href={site.phoneHref} className="w-full">
              Call {site.phone}
            </Button>
            <p className="text-sm text-silver">
              Website{" "}
              <a
                href={site.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline decoration-gold/70 underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                {site.websiteLabel}
              </a>
            </p>
            <div>
              <p className="text-sm font-medium text-white">Share Your Experience</p>
              <p className="mt-1 text-sm text-silver">
                Scan to leave a review. Replace this image when the real code is ready.
              </p>
              <div className="relative mt-4 h-40 w-40 overflow-hidden rounded-lg bg-charcoal">
                {!qrLoaded ? (
                  <div className="absolute inset-0 animate-pulse bg-white/5" />
                ) : null}
                <Image
                  src="/images/review-qr-placeholder.png"
                  alt="Placeholder QR code for leaving a review"
                  width={400}
                  height={400}
                  className={`h-full w-full object-cover transition-opacity ${qrLoaded ? "opacity-100" : "opacity-0"}`}
                  onLoad={() => setQrLoaded(true)}
                />
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
