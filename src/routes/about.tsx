import { createFileRoute } from "@tanstack/react-router";
import { Handshake, ShieldCheck, Sparkles } from "lucide-react";

import heroImg from "@/assets/hero.jpg";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/motion";
import { CTALink, Disclaimer, Eyebrow, Section } from "@/components/site/primitives";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Altix Net" },
      {
        name: "description",
        content:
          "Altix Net is an independent technical assistance company helping households with internet, Wi-Fi, router and cable problems. Not affiliated with any provider.",
      },
      { property: "og:title", content: "About Altix Net" },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const values = [
  {
    icon: ShieldCheck,
    title: "Independent",
    copy: "We are not an internet or cable provider, and we are not affiliated with or endorsed by any of them.",
  },
  {
    icon: Sparkles,
    title: "Plain language",
    copy: "Your issue, the likely causes and your options explained the way we'd want them explained to us.",
  },
  {
    icon: Handshake,
    title: "Transparent terms",
    copy: "Any applicable service fees are explained before you agree, and we don't promise what we can't deliver.",
  },
];

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Altix Net"
        title="Independent help when your connection lets you down."
        lead="Altix Net exists because internet, Wi-Fi and cable problems are frustrating and hard to diagnose. We're an independent assistance company that helps households understand what's going wrong and what their options are."
        image={heroImg}
        alt="Purple-lit living room with a large screen and glowing fiber optics"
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
          <Eyebrow>What we stand for</Eyebrow>
          <h2 className="mt-6 max-w-2xl font-display text-4xl leading-tight font-extrabold sm:text-5xl">
            Clear about who we are and what we do.
          </h2>
        </Reveal>
        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal as="li" key={v.title} delay={i * 90}>
              <div className="h-full rounded-3xl border border-border bg-card p-8">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent text-accent-foreground">
                  <v.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-7 font-display text-2xl font-bold">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{v.copy}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section className="bg-muted">
        <Reveal>
          <Disclaimer />
        </Reveal>
      </Section>
    </>
  );
}
