import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/5 bg-ink">
      <Container className="py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Link
              href="/"
              className="font-serif text-2xl tracking-tight text-white"
            >
              GOAT<span className="text-gold">.</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {siteConfig.tagline}. A 3-day immersive authority-building
              Mastermind by The GOAT Media.
            </p>
          </div>

          <nav
            className="grid grid-cols-2 gap-x-12 gap-y-3 sm:grid-cols-3"
            aria-label="Footer"
          >
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-white/70 transition-colors hover:text-gold"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/apply"
              className="text-sm text-gold transition-colors hover:text-gold-light"
            >
              Apply
            </Link>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/5 pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>{siteConfig.edition} · {siteConfig.location}</p>
        </div>
      </Container>
    </footer>
  );
}
