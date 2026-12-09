import { createFileRoute } from "@tanstack/react-router";
import { Home, Router as RouterIcon, Signal } from "lucide-react";

import wifiImg from "@/assets/wifi.jpg";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/motion";
import { CTALink, Disclaimer, Eyebrow, Section } from "@/components/site/primitives";

export const Route = createFileRoute("/wifi")({
  head: () => ({
    meta: [
      { title: "Wi-Fi & Router Help — Altix Net" },
      {
        name: "description",
        content:
          "Wi-Fi not connecting or dropping? Router or modem not working? Get independent assistance with troubleshooting options.",
      },
      { property: "og:title", content: "Wi-Fi & Router Help — Altix Net" },
      { property: "og:url", content: "/wifi" },
    ],
    links: [{ rel: "canonical", href: "/wifi" }],
  }),
  component: WifiPage,
});

const topics = [
  {
    icon: Home,
    title: "Whole-home coverage",
    copy: "Dead zones usually come down to router placement and building materials, not your internet plan.",
  },
  {
    icon: RouterIcon,
    title: "Mesh systems",
    copy: "For larger or multi-story homes, a mesh setup often solves what a single router can't.",
  },
  {
    icon: Signal,
    title: "Device load",
    copy: "Smart home devices, laptops and phones all compete for bandwidth — we help you plan for the real number.",
  },
];

function WifiPage() {
  return (
    <>
      <PageHero
        eyebrow="Wi-Fi & router help"
        title="Wi-Fi not connecting, or keeps dropping?"
        lead="Router troubleshooting, modem not working, slow Wi-Fi or dead spots — speak with our assistance team about what's going on. Independent assistance, not your internet provider."
        image={wifiImg}
        alt="Wireless signal visualized through a home floor plan"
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
          <Eyebrow>Common fixes</Eyebrow>
          <h2 className="mt-6 max-w-2xl font-display text-4xl leading-tight font-extrabold sm:text-5xl">
            Most dead spots have a simple cause.
          </h2>
        </Reveal>
        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {topics.map((t, i) => (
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

      <Section>
        <Reveal>
          <Disclaimer />
        </Reveal>
      </Section>
    </>
  );
}
