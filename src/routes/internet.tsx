import { createFileRoute } from "@tanstack/react-router";
import { Gauge, Router as RouterIcon, Wifi, Zap } from "lucide-react";

import fiberImg from "@/assets/fiber.jpg";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/motion";
import { CTALink, Disclaimer, Eyebrow, Section } from "@/components/site/primitives";

export const Route = createFileRoute("/internet")({
  head: () => ({
    meta: [
      { title: "Internet Not Working or Slow? — Altix Net" },
      {
        name: "description",
        content:
          "Slow internet, dropped connections or no connection at all? Get independent assistance understanding the issue and your troubleshooting options.",
      },
      { property: "og:title", content: "Internet Not Working or Slow? — Altix Net" },
      { property: "og:url", content: "/internet" },
    ],
    links: [{ rel: "canonical", href: "/internet" }],
  }),
  component: InternetPage,
});

const types = [
  {
    icon: Zap,
    title: "Connection drops",
    copy: "Internet that keeps disconnecting is often down to the modem, cabling or signal level rather than your plan.",
  },
  {
    icon: RouterIcon,
    title: "Slow internet",
    copy: "Slow speeds can come from the router, Wi-Fi interference, too many devices, or the line itself. We help you narrow it down.",
  },
  {
    icon: Wifi,
    title: "No connection",
    copy: "Lights on the modem, no internet on devices? We walk through the checks that separate a home issue from a provider outage.",
  },
];

const speedGuide = [
  { need: "Browsing & email", mbps: "25–100 Mbps" },
  { need: "HD streaming, 1–2 devices", mbps: "100–200 Mbps" },
  { need: "4K streaming & remote work", mbps: "300–500 Mbps" },
  { need: "Large households, gaming, smart home", mbps: "500–1000+ Mbps" },
];

function InternetPage() {
  return (
    <>
      <PageHero
        eyebrow="Internet help"
        title="Internet slow, dropping or not connecting?"
        lead="Speak with our assistance team to understand what's behind your internet problem and what you can try. Independent assistance — not your internet provider."
        image={fiberImg}
        alt="Glowing violet fiber optic strands"
      >
        <CTALink to="/contact">Request a callback</CTALink>
        <a
          href="tel:+18883172489"
          onClick={() => window.gtag_report_conversion?.()}
          className="ml-3 inline-flex min-h-11 items-center justify-center rounded-full border border-primary/30 px-7 text-sm font-semibold text-primary transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent"
        >
          Call Now for Assistance · (888) 317-2489
        </a>
      </PageHero>

      <Section>
        <Reveal>
          <Eyebrow>Common problems</Eyebrow>
          <h2 className="mt-6 max-w-2xl font-display text-4xl leading-tight font-extrabold sm:text-5xl">
            Why internet misbehaves, explained plainly.
          </h2>
        </Reveal>
        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {types.map((t, i) => (
            <Reveal as="li" key={t.title} delay={i * 90}>
              <div className="h-full rounded-3xl border border-border bg-card p-8">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent text-accent-foreground">
                  <t.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-7 font-display text-2xl font-bold">{t.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t.copy}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section className="bg-muted">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <Eyebrow>Speed reference</Eyebrow>
            <h2 className="mt-6 font-display text-4xl leading-tight font-extrabold sm:text-5xl">
              Is your speed in the right range?
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
              These are educational ranges to help you judge whether your speeds are reasonable, not a
              quote or a promise from any provider.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <div className="overflow-hidden rounded-3xl border border-border bg-card">
              {speedGuide.map((row, i) => (
                <div
                  key={row.need}
                  className={`flex items-center justify-between gap-4 px-7 py-5 text-sm ${
                    i !== speedGuide.length - 1 ? "border-b border-border" : ""
                  }`}
                >
                  <span className="font-medium">{row.need}</span>
                  <span className="flex items-center gap-2 font-semibold text-primary">
                    <Gauge className="h-4 w-4" /> {row.mbps}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      <Section>
        <Reveal>
          <Disclaimer />
        </Reveal>
      </Section>
    </>
  );
}
