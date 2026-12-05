import Link from "next/link";
import { site } from "@/data/site";

type BrandLogoProps = {
  className?: string;
  href?: string;
};

export function BrandLogo({ className = "", href = "/" }: BrandLogoProps) {
  return (
    <Link
      href={href}
      className={`inline-flex flex-wrap items-baseline gap-x-1.5 font-display leading-none ${className}`.trim()}
      aria-label={site.brand.fullName}
    >
      <span className="text-sm font-medium text-silver sm:text-base">
        {site.brand.prefix}
      </span>
      <span className="text-lg font-semibold text-gold sm:text-xl">
        {site.brand.name}
      </span>
      <span className="text-xs font-medium uppercase tracking-[0.28em] text-silver sm:text-sm">
        {site.brand.suffix}
      </span>
    </Link>
  );
}
