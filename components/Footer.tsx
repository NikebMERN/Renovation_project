import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { Container } from "@/components/Container";
import { navLinks, site } from "@/data/site";

export function Footer() {
  return (
    <footer className="mt-auto bg-surface">
      <div className="h-px w-full bg-gold-gradient" aria-hidden="true" />

      <Container className="py-12 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-4">
            <BrandLogo />
            <p className="max-w-xs text-sm leading-relaxed text-silver">
              Remodeling, repairs, and renovations done right — by{" "}
              {site.owner}.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-silver">
              <li>
                <a
                  href={site.phoneHref}
                  className="rounded-sm transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={site.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-sm transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  {site.websiteLabel}
                </a>
              </li>
              <li className="text-white/90">{site.owner}</li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="rounded-sm text-silver transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-12 border-t border-white/10 pt-6 text-xs text-silver/80">
          © 2026 {site.brand.fullName}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
