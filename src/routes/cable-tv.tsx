import { createFileRoute } from "@tanstack/react-router";
import { Clapperboard, Layers, Tv } from "lucide-react";

import cableImg from "@/assets/cable.jpg";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/motion";
import { CTALink, Disclaimer, Eyebrow, Section } from "@/components/site/primitives";

export const Route = createFileRoute("/cable-tv")({
  head: () => ({
    meta: [
      { title: "Cable TV Not Working? — Altix Net" },
      {
        name: "description",
        content:
          "Cable TV not working or signal problems? Get independent assistance understanding the issue and your troubleshooting options.",
      },
      { property: "og:title", content: "Cable TV Not Working? — Altix Net" },
      { property: "og:url", content: "/cable-tv" },
    ],
    links: [{ rel: "canonical", href: "/cable-tv" }],
  }),
  component: CableTvPage,
});

const topics = [
  {
    icon: Tv,
    title: "Signal problems",
    copy: "Pixelation, freezing or \"no signal\" messages often trace back to cabling, splitters or equipment rather than the channel line-up.",
  },
  {
    icon: Layers,
    title: "Cable & internet together",
    copy: "When TV and internet share the same line, one fault can affect both. We help you work out where to look first.",
  },
  {
    icon: Clapperboard,
    title: "Boxes & equipment",
    copy: "Set-top boxes, remotes and connections that won't cooperate — we help you check the basics and know when your provider needs to step in.",
  },
];

function CableTvPage() {
  return (
    <>
      <PageHero
        eyebrow="Cable TV help"
        title="Cable TV not working or losing signal?"
        lead="Pixelation, missing channels, a box that won't start — speak with our assistance team to understand the likely cause and what to try. Independent assistance, not your cable provider."
        image={cableImg}
        alt="Living room with a large television glowing in violet light"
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
          <Eyebrow>What we help with</Eyebrow>
          <h2 className="mt-6 max-w-2xl font-display text-4xl leading-tight font-extrabold sm:text-5xl">
            Three common cable TV problems.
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

      <Section className="bg-muted">
        <Reveal>
          <div className="rounded-[2.5rem] border border-border bg-card p-8 sm:p-14">
            <Eyebrow>A quick note</Eyebrow>
            <h2 className="mt-6 font-display text-3xl leading-tight font-extrabold sm:text-4xl">
              Some fixes have to come from your provider.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
              If an outage or fault is on your provider's side of the line, we'll tell you so and
              help you understand your next steps. We can't access provider accounts or promise to
              restore a disconnected service.
            </p>
          </div>
        </Reveal>
      </Section>

      <Section>
        <Reveal>
          <Disclaimer />
        </Reveal>
      </Section>
    </>
  );
}
