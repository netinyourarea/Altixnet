import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Gauge,
  Headphones,
  MapPin,
  MonitorPlay,
  Quote,
  Router as RouterIcon,
  ShieldCheck,
  Sparkles,
  Tv,
  Wifi,
} from "lucide-react";
import { useState } from "react";

import heroImg from "@/assets/hero.jpg";
import fiberImg from "@/assets/fiber.jpg";
import streamingImg from "@/assets/streaming.jpg";
import gamingImg from "@/assets/gaming.jpg";
import workImg from "@/assets/work.jpg";
import smartHomeImg from "@/assets/smarthome.jpg";
import coverageImg from "@/assets/coverage.jpg";

import { TextLoop } from "@/components/site/TextLoop";
import { Counter, Parallax, Reveal } from "@/components/site/motion";
import { CTALink, Eyebrow, Section } from "@/components/site/primitives";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Home,
});

const services = [
  {
    icon: Wifi,
    title: "Slow or No Internet",
    copy: "Internet running slow, dropping out or not connecting at all? We help you work out why and what to try next.",
    to: "/internet",
  },
  {
    icon: Tv,
    title: "Cable TV Issues",
    copy: "Cable TV not working or picture and signal problems? Talk through the likely causes and your troubleshooting options.",
    to: "/cable-tv",
  },
  {
    icon: MonitorPlay,
    title: "Streaming Problems",
    copy: "Buffering, freezing or apps that won't load on your TV or devices — we help pin down whether it's the connection or the device.",
    to: "/streaming",
  },
  {
    icon: RouterIcon,
    title: "Router, Modem & Wi-Fi",
    copy: "Modem not working, Wi-Fi not connecting or dropping, dead spots in the house — router and Wi-Fi troubleshooting.",
    to: "/wifi",
  },
];

const lifeCards = [
  {
    img: streamingImg,
    title: "Streaming",
    copy: "Multiple 4K streams without the buffering wheel.",
  },
  { img: gamingImg, title: "Gaming", copy: "Low-latency setups and wired-vs-wireless trade-offs." },
  { img: workImg, title: "Work From Home", copy: "Stable uploads for calls, transfers and VPNs." },
  {
    img: smartHomeImg,
    title: "Smart Home",
    copy: "Dozens of devices, one network that stays calm.",
  },
];

const benefits = [
  {
    icon: ShieldCheck,
    title: "Independent & upfront",
    copy: "We are an independent assistance company, not your internet or cable provider, and we say so clearly.",
  },
  {
    icon: Gauge,
    title: "Plain-language troubleshooting",
    copy: "Your issue and your options explained without jargon.",
  },
  {
    icon: Headphones,
    title: "Real people on the phone",
    copy: "Speak with a support specialist who walks through the problem with you.",
  },
  {
    icon: MapPin,
    title: "Transparent terms",
    copy: "Any applicable service fees are explained before you agree to anything.",
  },
];

const testimonials = [
  {
    quote:
      "My internet kept disconnecting and I had no idea why. Twenty minutes on the phone and I finally understood what was going on and what to try.",
    name: "Dana R.",
    place: "Round Rock, TX",
  },
  {
    quote:
      "They were upfront that they aren't my internet provider, which honestly made me trust the advice more.",
    name: "Marcus L.",
    place: "Columbus, OH",
  },
  {
    quote:
      "The Wi-Fi walkthrough fixed the dead spot in our back bedroom without buying anything new.",
    name: "Priya S.",
    place: "Sacramento, CA",
  },
];

const faqPreview = [
  {
    q: "Are you an internet or cable provider?",
    a: "No. Altix Net is an independent technical assistance company. We are not affiliated with or endorsed by any internet or cable provider, and we are not their official support department.",
  },
  {
    q: "Does using Altix Net cost anything?",
    a: "Any applicable service fees are explained before you agree to anything. Your internet or cable service itself is billed by your provider under their own terms.",
  },
  {
    q: "Can you access my provider account or restore a disconnected service?",
    a: "No. We can't access your provider account, and we can't reconnect a service that your provider has disconnected. We help you understand your issue and your troubleshooting options.",
  },
];

function Home() {
  const [household, setHousehold] = useState(4);
  const suggested = Math.min(2000, Math.max(100, household * 150));

  return (
    <>
      {/* Cinematic hero */}
      <section className="surface-ink relative flex min-h-[92vh] items-end overflow-hidden px-5 pt-32 pb-14 sm:px-8">
        <img
          src={heroImg}
          alt="Purple-lit living room with a large screen and glowing fiber optics"
          width={1920}
          height={1088}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,oklch(0.14_0.05_300/0.75),oklch(0.14_0.05_300/0.35)_45%,oklch(0.14_0.05_300/0.95))]" />

        <div className="relative mx-auto w-full max-w-7xl">
          <Reveal>
            <Eyebrow tone="dark">
              <Sparkles className="h-3.5 w-3.5" /> Independent technical assistance
            </Eyebrow>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="mt-8 max-w-5xl font-display text-5xl leading-[0.98] font-extrabold tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl">
              Having Internet or <span className="text-gradient">Wi-Fi Problems?</span>
            </h1>
          </Reveal>
          <Reveal delay={220}>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-ink-foreground/80 sm:text-lg">
              Get assistance with your internet, router and cable connection. Experiencing slow
              internet, connection drops, router problems or cable TV interruptions? Speak with our
              assistance team to understand your issue and your available troubleshooting options.
            </p>
          </Reveal>
          <Reveal delay={320}>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="tel:+18883172489"
                onClick={() => window.gtag_report_conversion?.()}
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-7 text-sm font-semibold tracking-wide text-primary-foreground shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-violet"
              >
                Call Now for Assistance · (888) 317-2489
              </a>
              <CTALink to="/internet" variant="ghost-dark">
                See What We Help With <ArrowRight className="ml-2 h-4 w-4" />
              </CTALink>
            </div>
            <p className="mt-5 max-w-2xl text-xs leading-relaxed text-ink-foreground/65">
              Independent technical assistance. Not affiliated with or endorsed by any internet or
              cable provider. Any applicable service fees are disclosed before you agree to
              anything.
            </p>
          </Reveal>

          <Reveal delay={420}>
            <dl className="mt-16 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4">
              {[
                { label: "Households assisted", value: 48, suffix: "K+" },
                { label: "Service areas covered", value: 1200, suffix: "+" },
                { label: "Avg. call length", value: 12, suffix: " min" },
                { label: "Support satisfaction", value: 4.8, suffix: "/5", d: 1 },
              ].map((s) => (
                <div key={s.label} className="min-w-0">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-3xl font-extrabold sm:text-4xl">
                    <Counter to={s.value} suffix={s.suffix} decimals={s.d ?? 0} />
                  </dd>
                  <p className="mt-2 text-xs tracking-wide text-ink-foreground/60 uppercase">
                    {s.label}
                  </p>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <TextLoop text="SLOW INTERNET ✦ NO CONNECTION ✦ ROUTER & WI-FI ✦ CABLE ISSUES ✦" />

      {/* Service showcase */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <Reveal>
            <Eyebrow>What we help with</Eyebrow>
            <h2 className="mt-6 font-display text-4xl leading-tight font-extrabold sm:text-5xl">
              Internet, cable and Wi-Fi
              <span className="text-gradient"> troubles, sorted</span>.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="text-base leading-relaxed text-muted-foreground lg:pb-3">
              Slow internet, no connection, router problems, Wi-Fi issues or cable outages — tell us
              what's happening and we'll help you understand the problem and the options for fixing
              it.
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-5 md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 90}>
              <Link
                to={s.to}
                className="group block h-full rounded-3xl border border-border bg-card p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-[var(--shadow-soft)]"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent text-accent-foreground transition-colors group-hover:bg-[image:var(--gradient-brand)] group-hover:text-violet-foreground">
                  <s.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-7 font-display text-2xl font-bold">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.copy}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  Learn more
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* Interactive speed / connectivity */}
      <Section className="surface-ink relative overflow-hidden rounded-[2.5rem] mx-4 sm:mx-8">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <div className="min-w-0">
            <Reveal>
              <Eyebrow tone="dark">Connectivity planner</Eyebrow>
              <h2 className="mt-6 font-display text-4xl leading-tight font-extrabold sm:text-5xl">
                How much speed does your home actually need?
              </h2>
              <p className="mt-5 text-base leading-relaxed text-ink-foreground/70">
                Slide to the number of connected devices in your home. This is an educational
                estimate to help frame the conversation — not a quote or a guarantee.
              </p>
            </Reveal>

            <Reveal delay={140}>
              <div className="glass mt-10 rounded-3xl p-7">
                <label htmlFor="devices" className="text-sm font-semibold">
                  Connected devices: <span className="text-gradient">{household}</span>
                </label>
                <input
                  id="devices"
                  type="range"
                  min={1}
                  max={12}
                  value={household}
                  onChange={(e) => setHousehold(Number(e.target.value))}
                  className="mt-5 h-2 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-[oklch(0.62_0.26_300)]"
                />
                <div className="mt-8 flex flex-wrap items-end gap-x-3 gap-y-1">
                  <span className="font-display text-6xl font-extrabold">{suggested}</span>
                  <span className="pb-2 text-sm tracking-[0.2em] uppercase text-ink-foreground/60">
                    Mbps range to discuss
                  </span>
                </div>
                <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-[image:var(--gradient-brand)] transition-[width] duration-700"
                    style={{ width: `${(suggested / 2000) * 100}%` }}
                  />
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={200}>
            <Parallax strength={40}>
              <img
                src={fiberImg}
                alt="Glowing violet fiber optic strands"
                loading="lazy"
                width={1280}
                height={960}
                className="aspect-4/3 w-full rounded-[2rem] object-cover shadow-[var(--shadow-lift)]"
              />
            </Parallax>
          </Reveal>
        </div>
      </Section>

      {/* Purple-and-white feature section */}
      <Section>
        <div className="rounded-[2.5rem] border border-border bg-[image:var(--gradient-soft)] p-8 sm:p-14">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <Reveal>
              <Eyebrow>How it works</Eyebrow>
              <h2 className="mt-6 font-display text-4xl leading-tight font-extrabold sm:text-5xl">
                Understand the problem,
                <br />
                <span className="text-gradient">then the fix.</span>
              </h2>
            </Reveal>
            <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {[
                [
                  "Tell us what's happening",
                  "Slow speeds, dropped connections, no signal, a router that won't connect — describe it in your own words.",
                ],
                [
                  "We narrow down the cause",
                  "Modem, router, Wi-Fi, cabling or something your provider needs to look at — we help you work out which.",
                ],
                [
                  "Your options, explained",
                  "Clear troubleshooting steps and next steps, including when the fix has to come from your provider.",
                ],
                [
                  "Honest about limits",
                  "We can't access provider accounts or promise to restore a service we don't control, and we'll tell you so.",
                ],
              ].map(([t, c], i) => (
                <Reveal key={t} delay={i * 90}>
                  <h3 className="font-display text-lg font-bold">{t}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{c}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Built for the way you live */}
      <Section>
        <Reveal>
          <Eyebrow>Everyday reality</Eyebrow>
          <h2 className="mt-6 max-w-2xl font-display text-4xl leading-tight font-extrabold sm:text-5xl">
            Built for the way you live.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {lifeCards.map((c, i) => (
            <Reveal key={c.title} delay={i * 100}>
              <article className="group relative h-[26rem] overflow-hidden rounded-[1.75rem]">
                <img
                  src={c.img}
                  alt={c.title}
                  loading="lazy"
                  width={1024}
                  height={1280}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,oklch(0.16_0.05_300/0.9))]" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-ink-foreground">
                  <h3 className="font-display text-2xl font-bold">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-foreground/75 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    {c.copy}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Benefits */}
      <Section className="bg-muted">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <Eyebrow>Trusted assistance</Eyebrow>
            <h2 className="mt-6 font-display text-4xl leading-tight font-extrabold sm:text-5xl">
              A service you can question.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
              We publish what we are and what we aren't, up front. That's the whole basis of the
              relationship.
            </p>
          </Reveal>
          <ul className="grid gap-5 sm:grid-cols-2">
            {benefits.map((b, i) => (
              <Reveal as="li" key={b.title} delay={i * 90}>
                <div className="h-full rounded-3xl bg-card p-7 shadow-[0_20px_50px_-40px_rgba(60,0,120,0.6)]">
                  <b.icon className="h-5 w-5 text-primary" />
                  <h3 className="mt-5 font-display text-lg font-bold">{b.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{b.copy}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      {/* Coverage */}
      <section className="surface-ink relative overflow-hidden px-5 py-24 sm:px-8 md:py-32">
        <img
          src={coverageImg}
          alt="Abstract violet network of connected nodes over a city"
          loading="lazy"
          width={1600}
          height={1000}
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-[radial-gradient(80%_80%_at_70%_50%,transparent,oklch(0.14_0.05_300/0.9))]" />
        <div className="relative mx-auto w-full max-w-7xl">
          <Reveal>
            <Eyebrow tone="dark">Provider support</Eyebrow>
            <h2 className="mt-6 max-w-3xl font-display text-4xl leading-tight font-extrabold sm:text-6xl">
              Whoever your provider is, start with a call.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-foreground/75">
              Tell us which internet or cable provider you use and what's going wrong, and we'll
              explain how we can help. We're an independent company, not your provider's official
              customer-support department.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="tel:+18883172489"
                onClick={() => window.gtag_report_conversion?.()}
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-7 text-sm font-semibold tracking-wide text-primary-foreground shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-violet"
              >
                Call Now for Assistance · (888) 317-2489
              </a>
              <CTALink to="/wifi" variant="ghost-dark">
                Wi-Fi & router help
              </CTALink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Testimonials */}
      <Section>
        <Reveal>
          <Eyebrow>What people say</Eyebrow>
          <h2 className="mt-6 max-w-2xl font-display text-4xl leading-tight font-extrabold sm:text-5xl">
            Conversations, not sales scripts.
          </h2>
        </Reveal>
        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal as="li" key={t.name} delay={i * 100}>
              <figure className="flex h-full flex-col rounded-3xl border border-border bg-card p-8">
                <Quote className="h-6 w-6 text-primary" />
                <blockquote className="mt-6 flex-1 text-sm leading-relaxed text-foreground">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-7 border-t border-border pt-5 text-sm">
                  <span className="font-semibold">{t.name}</span>
                  <span className="block text-muted-foreground">{t.place}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* FAQ preview */}
      <Section className="bg-muted">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <Eyebrow>Common questions</Eyebrow>
            <h2 className="mt-6 font-display text-4xl leading-tight font-extrabold sm:text-5xl">
              Straight answers.
            </h2>
            <CTALink to="/faq" variant="outline" className="mt-8">
              See all FAQs
            </CTALink>
          </Reveal>
          <ul className="space-y-4">
            {faqPreview.map((f, i) => (
              <Reveal as="li" key={f.q} delay={i * 90}>
                <div className="rounded-3xl bg-card p-7">
                  <h3 className="font-display text-lg font-bold">{f.q}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      <TextLoop text="DESCRIBE ✦ DIAGNOSE ✦ UNDERSTAND ✦ GET ASSISTANCE ✦" duration={48} />

      {/* Final CTA */}
      <Section>
        <Reveal>
          <div className="rounded-[2.5rem] bg-[image:var(--gradient-brand)] px-8 py-16 text-center text-violet-foreground sm:px-14 md:py-24">
            <h2 className="mx-auto max-w-3xl font-display text-4xl leading-tight font-extrabold sm:text-6xl">
              Internet or cable acting up? Let's sort it out.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/85">
              Speak to a support specialist about your internet, Wi-Fi, router or cable issue.
              Independent assistance — any applicable fees are explained up front.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <a
                href="tel:+18883172489"
                onClick={() => window.gtag_report_conversion?.()}
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-white px-7 text-sm font-semibold text-primary transition-transform hover:-translate-y-0.5"
              >
                Call Now · (888) 317-2489
              </a>
              <Link
                to="/contact"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/60 px-7 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
              >
                Request a Callback
              </Link>
              <CTALink to="/about" variant="ghost-dark">
                About Altix Net
              </CTALink>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
