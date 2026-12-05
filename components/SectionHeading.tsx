import type { ReactNode } from "react";

type SectionHeadingProps = {
  title: string;
  eyebrow?: string;
  subtitle?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  className?: string;
};

export function SectionHeading({
  title,
  eyebrow,
  subtitle,
  align = "left",
  as: Heading = "h2",
  className = "",
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <div className={`flex flex-col gap-3 ${alignment} ${className}`.trim()}>
      {eyebrow ? (
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-silver sm:text-sm">
          {eyebrow}
        </p>
      ) : null}

      <Heading className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </Heading>

      <span
        aria-hidden="true"
        className="h-px w-16 bg-gold-gradient sm:w-20"
      />

      {subtitle ? (
        <p className="max-w-2xl text-base leading-relaxed text-silver sm:text-lg">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
