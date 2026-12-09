import { createFileRoute } from "@tanstack/react-router";
import { Film, Smartphone, Tv2 } from "lucide-react";

import streamingImg from "@/assets/streaming.jpg";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/motion";
import { CTALink, Disclaimer, Eyebrow, Section } from "@/components/site/primitives";

export const Route = createFileRoute("/streaming")({
  head: () => ({
    meta: [
      { title: "Streaming & Buffering Help — Altix Net" },
      {
        name: "description",
        content:
          "Streaming buffering or apps not loading? Get independent assistance working out whether it's your connection, Wi-Fi or device.",
      },
      { property: "og:title", content: "Streaming & Buffering Help — Altix Net" },
      { property: "og:url", content: "/streaming" },
    ],
    links: [{ rel: "canonical", href: "/streaming" }],
  }),
  component: StreamingPage,
});

const guidance = [
  {
    icon: Tv2,
    title: "Devices",
    copy: "Smart TVs, streaming sticks and consoles each have their own quirks — we help you tell a device problem from a connection problem.",
  },
  {
    icon: Film,
    title: "Apps",
    copy: "Apps that crash, won't sign in or keep buffering — we help you narrow down whether the cause is the app, the device or your network.",
  },
  {
    icon: Smartphone,
    title: "Multi-device streaming",
    copy: "Several streams at once can overload a connection or router. We help you see whether that's what's happening.",
  },
];

function StreamingPage() {
  return (
    <>
      <PageHero
        eyebrow="Streaming help"
        title="Streaming buffering, freezing or not loading?"
        lead="Most streaming problems come back to the connection, the Wi-Fi or the device. Speak with our assistance team to work out which, and what to try. Independent assistance, not a provider."
        image={streamingImg}
        alt="Streaming interface glowing on a screen in a dark room"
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
          <Eyebrow>Where to look</Eyebrow>
          <h2 className="mt-6 max-w-2xl font-display text-4xl leading-tight font-extrabold sm:text-5xl">
            Devices, apps, and the connection behind them.
          </h2>
        </Reveal>
        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {guidance.map((g, i) => (
            <Reveal as="li" key={g.title} delay={i * 90}>
              <div className="h-full rounded-3xl border border-border bg-card p-8">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent text-accent-foreground">
                  <g.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-7 font-display text-2xl font-bold">{g.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{g.copy}</p>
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
