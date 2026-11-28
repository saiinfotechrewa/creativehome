import type { Metadata } from "next";
import {
  ArrowRight,
  Building2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from "lucide-react";
import type { CSSProperties } from "react";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, Stagger, StaggerItem } from "@/components/shared/motion";
import { JsonLd } from "@/components/shared/json-ld";
import { getIcon } from "@/lib/icons";
import type { IconName } from "@/lib/icons";
import { SITE_CONFIG } from "@/lib/constants";
import { getSolution } from "@/data/solutions";

/* ------------------------------------------------------------------ */
/*  Mechanic is a consumer app (home services), not a monthly SaaS,     */
/*  so it gets a bespoke page like Custom Development. The dynamic      */
/*  [slug] route never generates this slug.                             */
/*                                                                      */
/*  This page is also the public proof that the Mechanic brand and the  */
/*  SMS sender ID MECHIC belong to the operator named in SITE_CONFIG.   */
/* ------------------------------------------------------------------ */

const SOLUTION = getSolution("mechanic");
const HEX = SOLUTION?.hex ?? "#f87171";
const GRADIENT = SOLUTION?.gradient ?? "from-red-500 to-orange-600";
const COLOR = SOLUTION?.color ?? "text-red-400";

const URL = `${SITE_CONFIG.url}/solutions/mechanic`;
const APP_URL = "https://mechanic.creativedox.com";
const SENDER_ID = "MECHIC";

interface Card {
  icon: IconName;
  title: string;
  description: string;
}

const SERVICES: Card[] = [
  {
    icon: "zap",
    title: "Electrician",
    description:
      "Wiring faults, switches, fans, lights, and fitting work at home or shop.",
  },
  {
    icon: "wrench",
    title: "Plumber",
    description:
      "Leaks, taps, fittings, blockages, and bathroom or kitchen plumbing.",
  },
  {
    icon: "cloud",
    title: "AC Technician",
    description:
      "AC service, gas refill, installation, and repair by trained technicians.",
  },
  {
    icon: "settings",
    title: "Washing Machine Repair",
    description:
      "Diagnosis and repair for front-load and top-load washing machines.",
  },
];

const PROMISES: Card[] = [
  {
    icon: "user-check",
    title: "Verified professionals",
    description:
      "Every technician's identity, address, and skills are checked by our team before they can take jobs.",
  },
  {
    icon: "receipt-text",
    title: "Clear prices",
    description:
      "Fixed-price services show the price before you book. For repairs, you approve the estimate before extra work starts.",
  },
  {
    icon: "wallet",
    title: "Safe online payment",
    description:
      "Pay online through the app and get a digital invoice for every job.",
  },
  {
    icon: "shield-check",
    title: "Support after the job",
    description:
      "Raise a complaint or warranty claim from your booking history — we follow it up with the technician.",
  },
];

const STEPS: Card[] = [
  {
    icon: "map-pin",
    title: "Choose city & service",
    description: "Pick your city and the service you need.",
  },
  {
    icon: "clock",
    title: "Pick a time",
    description: "Choose a slot that suits you and pay online.",
  },
  {
    icon: "user-check",
    title: "A verified partner arrives",
    description:
      "The assigned technician completes the job and you get the invoice.",
  },
];

export const metadata: Metadata = {
  title: "Mechanic — Home Services App",
  description:
    "Mechanic connects customers with verified electricians, plumbers, AC and washing machine technicians. A product of Sai Computers and Refrigeration, Rewa (MP).",
  alternates: { canonical: URL },
  openGraph: {
    title: `Mechanic — Home Services App | ${SITE_CONFIG.name}`,
    description:
      "Book verified home-service professionals with clear prices and support after the job. Mechanic is a product of Sai Computers and Refrigeration.",
    url: URL,
    siteName: SITE_CONFIG.name,
    type: "website",
    images: [{ url: SITE_CONFIG.ogImage }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mechanic — Home Services App",
    description: "A product of Sai Computers and Refrigeration.",
  },
};

function jsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${URL}#service`,
        name: "Mechanic",
        serviceType: "Home repair and maintenance services",
        description:
          "Booking platform for verified electricians, plumbers, AC and appliance technicians.",
        url: APP_URL,
        brand: { "@type": "Brand", name: "Mechanic" },
        provider: {
          "@type": "Organization",
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
          address: SITE_CONFIG.address,
        },
        areaServed: { "@type": "City", name: "Rewa" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_CONFIG.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Solutions",
            item: `${SITE_CONFIG.url}/#solutions`,
          },
          { "@type": "ListItem", position: 3, name: "Mechanic", item: URL },
        ],
      },
    ],
  };
}

function CardGrid({ items, cols }: { items: Card[]; cols: string }) {
  return (
    <Stagger className={`mt-16 grid gap-5 ${cols}`}>
      {items.map((item) => {
        const Icon = getIcon(item.icon);
        return (
          <StaggerItem key={item.title} className="h-full">
            <div
              style={{ "--accent": `${HEX}4d` } as CSSProperties}
              className="bg-card relative flex h-full flex-col rounded-2xl border border-[#1e1e22] p-7 transition-colors duration-200 hover:border-(--accent)"
            >
              <span
                className={`grid h-12 w-12 place-items-center rounded-xl ${COLOR}`}
                style={{
                  backgroundColor: `${HEX}1a`,
                  boxShadow: `0 0 24px -6px ${HEX}66`,
                }}
              >
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="text-foreground mt-5 text-lg font-semibold">
                {item.title}
              </h3>
              <p className="text-muted mt-2 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}

export default function MechanicPage() {
  return (
    <>
      <JsonLd data={jsonLd()} />

      {/* ---------------------------------------------------------- Hero */}
      <section className="relative overflow-hidden pt-36 pb-20 sm:pt-40 sm:pb-24">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full opacity-25 blur-[120px]"
          style={{ background: HEX }}
        />
        <Container className="relative">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <Reveal>
              <span
                className={`border-border bg-card inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium ${COLOR}`}
              >
                Our App · Home Services
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="text-foreground mt-6 text-4xl font-bold tracking-tight text-balance sm:text-5xl md:text-6xl">
                Mechanic — trusted home services, booked in minutes
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-muted-foreground mt-6 max-w-2xl text-base leading-relaxed sm:text-lg">
                Mechanic connects you with verified electricians, plumbers, AC
                and appliance technicians — with clear prices, online payment,
                and support after the job.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="text-foreground mt-4 text-sm font-medium">
                Mechanic is a product of {SITE_CONFIG.name}.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
                <ButtonLink
                  href={APP_URL}
                  size="lg"
                  variant="primary"
                  iconRight={<ArrowRight className="h-4 w-4" />}
                >
                  Open Mechanic
                </ButtonLink>
                <ButtonLink href="/contact" size="lg" variant="secondary">
                  Contact Us
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------ Services */}
      <section className="py-24 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Services"
            title="Launch services in Rewa"
            description="We are starting with a controlled pilot in Rewa, Madhya Pradesh, and will add more services and cities over time."
          />
          <CardGrid items={SERVICES} cols="sm:grid-cols-2 lg:grid-cols-4" />
        </Container>
      </section>

      {/* ------------------------------------------------------ Promises */}
      <section className="bg-card/30 border-border border-y py-24 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Why Mechanic"
            title="Built for trust, before and after the job"
          />
          <CardGrid items={PROMISES} cols="sm:grid-cols-2 lg:grid-cols-4" />
        </Container>
      </section>

      {/* --------------------------------------------------------- Steps */}
      <section className="py-24 sm:py-28">
        <Container>
          <SectionHeading eyebrow="How It Works" title="Three simple steps" />
          <CardGrid items={STEPS} cols="sm:grid-cols-3" />
        </Container>
      </section>

      {/* ------------------------------------------------ Operator / legal */}
      <section className="pb-24">
        <Container>
          <Reveal>
            <div className="bg-card border-border mx-auto max-w-3xl rounded-2xl border p-8 sm:p-10">
              <h2 className="text-foreground text-2xl font-semibold tracking-tight">
                Who runs Mechanic
              </h2>
              <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
                Mechanic is owned and operated by{" "}
                <strong>{SITE_CONFIG.name}</strong>, the same business behind
                CreativeDox. Booking, login (OTP), and service SMS for Mechanic
                are sent by {SITE_CONFIG.name} under the sender ID{" "}
                <strong>{SENDER_ID}</strong>.
              </p>
              <ul className="mt-6 space-y-3 text-sm">
                <li className="text-muted-foreground flex items-start gap-2.5">
                  <Building2 className="text-primary mt-0.5 h-4 w-4 shrink-0" />
                  {SITE_CONFIG.name} (Brand: Mechanic)
                </li>
                <li className="text-muted-foreground flex items-start gap-2.5">
                  <MapPin className="text-primary mt-0.5 h-4 w-4 shrink-0" />
                  {SITE_CONFIG.address}
                </li>
                <li className="text-muted-foreground flex items-start gap-2.5">
                  <Phone className="text-primary mt-0.5 h-4 w-4 shrink-0" />
                  {SITE_CONFIG.phone}
                </li>
                <li className="text-muted-foreground flex items-start gap-2.5">
                  <Mail className="text-primary mt-0.5 h-4 w-4 shrink-0" />
                  {SITE_CONFIG.email}
                </li>
                <li className="text-muted-foreground flex items-start gap-2.5">
                  <MessageSquare className="text-primary mt-0.5 h-4 w-4 shrink-0" />
                  SMS sender ID: {SENDER_ID}
                </li>
              </ul>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ------------------------------------------------------------ CTA */}
      <section className="pb-28">
        <Container>
          <Reveal>
            <div
              className={`relative overflow-hidden rounded-3xl bg-linear-to-br ${GRADIENT} p-10 text-center sm:p-16`}
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-black/30"
              />
              <div className="relative mx-auto flex max-w-2xl flex-col items-center">
                <h2 className="text-3xl font-bold tracking-tight text-balance text-white sm:text-4xl">
                  Need a technician in Rewa?
                </h2>
                <p className="mt-4 text-base leading-relaxed text-white/90 sm:text-lg">
                  Open Mechanic to see services and book a verified
                  professional.
                </p>
                <div className="mt-8">
                  <ButtonLink
                    href={APP_URL}
                    size="lg"
                    variant="secondary"
                    className="border-white/30 bg-white text-zinc-900 hover:bg-white/90"
                    iconRight={<ArrowRight className="h-4 w-4" />}
                  >
                    Open Mechanic
                  </ButtonLink>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
