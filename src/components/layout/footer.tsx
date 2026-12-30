import Link from "next/link";
import {
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Youtube,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { NewsletterForm } from "@/components/layout/newsletter-form";
import { FOOTER_NAV, LEGAL_LINKS } from "@/data/navigation";
import type { CompanyProfile } from "@/lib/company-content";
import { cn } from "@/lib/utils";
import { SITE_CONFIG } from "@/lib/constants";

/** Footer link with a sliding underline on hover. */
const footerLink =
  "text-muted-foreground hover:text-foreground after:bg-primary relative text-sm transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:transition-[width] after:duration-300 hover:after:w-full";

export function Footer({ company }: { company: CompanyProfile }) {
  const socials = [
    {
      label: "LinkedIn",
      href: company.social.linkedin,
      icon: Linkedin,
      hover: "hover:border-sky-400/50 hover:text-sky-400",
    },
    {
      label: "Twitter",
      href: company.social.twitter,
      icon: Twitter,
      hover: "hover:border-sky-300/50 hover:text-sky-300",
    },
    {
      label: "YouTube",
      href: company.social.youtube,
      icon: Youtube,
      hover: "hover:border-red-400/50 hover:text-red-400",
    },
    {
      label: "Instagram",
      href: company.social.instagram,
      icon: Instagram,
      hover: "hover:border-pink-400/50 hover:text-pink-400",
    },
  ].filter((s) => s.href);

  return (
    <footer className="bg-background relative">
      {/* Gradient top border */}
      <div
        aria-hidden
        className="via-primary/60 to-secondary/60 from-secondary/60 h-px w-full bg-linear-to-r"
      />

      <Container className="py-16">
        {/* Newsletter */}
        <div className="border-border flex flex-col items-start justify-between gap-6 border-b pb-12 lg:flex-row lg:items-center">
          <div>
            <h3 className="text-foreground text-xl font-semibold tracking-tight">
              Automation tips for growing businesses
            </h3>
            <p className="text-muted-foreground mt-2 max-w-md text-sm leading-relaxed">
              One practical email a month — playbooks, product updates, and
              ideas to cut busywork. No spam, unsubscribe anytime.
            </p>
          </div>
          <NewsletterForm />
        </div>

        {/* Link columns */}
        <div className="mt-12 grid grid-cols-2 gap-10 md:grid-cols-3 lg:grid-cols-6">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2">
              {company.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={company.logo}
                  alt={company.name}
                  className="h-8 w-auto max-w-[200px] object-contain"
                />
              ) : (
                <>
                  <span className="from-primary to-secondary grid h-8 w-8 place-items-center rounded-md bg-linear-to-br text-sm font-bold text-white">
                    {"{}"}
                  </span>
                  <span className="text-foreground text-lg font-semibold tracking-tight">
                    {company.name}
                  </span>
                </>
              )}
            </Link>
            <p className="text-muted-foreground mt-4 max-w-xs text-sm leading-relaxed">
              {company.description}
            </p>
            <div className="mt-6 flex items-center gap-2">
              {socials.map(({ label, href, icon: Icon, hover }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer noopener"
                  className={cn(
                    "border-border text-muted-foreground grid h-9 w-9 place-items-center rounded-md border transition-colors duration-200",
                    hover
                  )}
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {FOOTER_NAV.map((column) => (
            <div key={column.title}>
              <h4 className="text-foreground text-sm font-semibold">
                {column.title}
              </h4>
              <ul className="mt-4 space-y-3">
                {column.items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noreferrer noopener" : undefined}
                      className={footerLink}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h4 className="text-foreground text-sm font-semibold">Contact</h4>
            <ul className="mt-4 space-y-3">
              <li className="text-muted-foreground flex items-start gap-2.5 text-sm">
                <MapPin className="text-primary mt-0.5 h-4 w-4 shrink-0" />
                {company.addressText}
              </li>
              <li>
                <a
                  href={`tel:${company.phone.replace(/\s/g, "")}`}
                  className="text-muted-foreground hover:text-foreground flex items-center gap-2.5 text-sm transition-colors"
                >
                  <Phone className="text-primary h-4 w-4 shrink-0" />
                  {company.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${company.email}`}
                  className="text-muted-foreground hover:text-foreground flex items-center gap-2.5 text-sm transition-colors"
                >
                  <Mail className="text-primary h-4 w-4 shrink-0" />
                  {company.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-border mt-14 flex flex-col items-center justify-between gap-4 border-t pt-8 sm:flex-row">
          <div className="text-muted-foreground space-y-1 text-center text-sm sm:text-left">
            <p>
              © {new Date().getFullYear()} {company.name}. All rights reserved.
            </p>
            <p>
              CreativeDox,{" "}
              <a
                href="https://erp.creativedox.com"
                className="hover:text-foreground underline underline-offset-2"
              >
                VANIJ
              </a>
              ,{" "}
              <a
                href="https://service.creativedox.com"
                className="hover:text-foreground underline underline-offset-2"
              >
                Service Portal
              </a>{" "}
              and{" "}
              <Link
                href="/solutions/mechanic"
                className="hover:text-foreground underline underline-offset-2"
              >
                Mechanic
              </Link>{" "}
              are brands of {SITE_CONFIG.name}.
            </p>
          </div>
          <ul className="flex items-center gap-6">
            {LEGAL_LINKS.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className={footerLink}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
