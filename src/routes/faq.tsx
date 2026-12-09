import { createFileRoute } from "@tanstack/react-router";

import coverageImg from "@/assets/coverage.jpg";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/motion";
import { Disclaimer, Eyebrow, Section } from "@/components/site/primitives";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Altix Net" },
      {
        name: "description",
        content:
          "Answers to common questions about how Altix Net's independent internet, Wi-Fi and cable technical assistance works.",
      },
      { property: "og:title", content: "FAQ — Altix Net" },
      { property: "og:url", content: "/faq" },
    ],
    links: [{ rel: "canonical", href: "/faq" }],
  }),
  component: FaqPage,
});

const faqs = [
  {
    q: "Are you an internet or cable provider?",
    a: "No. Altix Net is an independent technical assistance company. We are not affiliated with or endorsed by any internet or cable provider, and we are not their official customer-support department.",
  },
  {
    q: "What kinds of problems do you help with?",
    a: "Slow internet, dropped or no connection, router and modem problems, Wi-Fi not connecting or dropping, cable TV signal problems and streaming issues.",
  },
  {
    q: "Does using Altix Net cost anything?",
    a: "Any applicable service fees are explained before you agree to anything. Your internet or cable service itself is billed by your provider under their own terms.",
  },
  {
    q: "Can you access my provider account or restore a disconnected service?",
    a: "No. We can't access your provider account, and we can't reconnect a service your provider has disconnected. We help you understand the issue and your troubleshooting options, including when the fix has to come from your provider.",
  },
  {
    q: "Which providers do you support?",
    a: "Tell us who your internet or cable provider is when you call and we'll explain how we can help. Provider names mentioned on this site are used only to describe the kind of problem you're having and do not imply any relationship with them.",
  },
  {
    q: "What happens after I contact you?",
    a: "A member of our team speaks with you about the problem you're having and your options. There's no obligation to continue.",
  },
  {
    q: "Do you sell my information?",
    a: "No. See our Privacy Policy for details on what we collect and how it's used.",
  },
];

function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Straight answers to the questions we hear most."
        lead="If something here doesn't cover your situation, call us — a real person will talk it through with you."
        image={coverageImg}
        alt="Abstract violet network of connected nodes over a city"
      />

      <Section>
        <Reveal>
          <Eyebrow>Common questions</Eyebrow>
        </Reveal>
        <ul className="mt-10 space-y-4">
          {faqs.map((f, i) => (
            <Reveal as="li" key={f.q} delay={i * 60}>
              <div className="rounded-3xl border border-border bg-card p-7">
                <h2 className="font-display text-lg font-bold">{f.q}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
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
