"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  ArrowRight,
  BarChart3,
  BriefcaseBusiness,
  CalendarCheck,
  Check,
  ChevronDown,
  CircleDollarSign,
  ClipboardCheck,
  Clock,
  Compass,
  Facebook,
  LineChart,
  Mail,
  Map,
  Megaphone,
  MessageSquare,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Zap
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useState } from "react";

const navItems = [
  ["Home", "home"],
  ["Results", "results"],
  ["Process", "process"],
  ["Testimonials", "testimonials"],
  ["FAQ", "faq"],
  ["Contact", "contact"]
] as const;

const painPoints = [
  "Some months are great. Other months feel like you're starting from zero again.",
  "People aren't finding your business.",
  "Referrals have slowed down.",
  "Competitors seem to be everywhere.",
  "Growth feels stuck despite working harder than ever."
];

const included = [
  "Customer Acquisition Strategy",
  "Audience Research & Targeting",
  "Offer Positioning",
  "Meta Ads Campaign Setup",
  "Ad Creative Strategy",
  "Ad Copywriting",
  "Lead Generation Funnel",
  "Campaign Optimization",
  "Performance Tracking",
  "Ongoing Support"
];

const solutionStages: Array<[string, string, LucideIcon]> = [
  ["Position", "Clarify the offer and market message.", Compass],
  ["Attract", "Launch ads around the right buying signals.", Target],
  ["Qualify", "Guide prospects through a clean lead path.", ClipboardCheck],
  ["Optimize", "Use data to improve quality and scale.", LineChart]
];

const processSteps: Array<[string, string, string[], LucideIcon]> = [
  [
    "01",
    "Strategy & Market Analysis",
    ["Ideal customer research", "Buying psychology analysis", "Messaging development", "Offer positioning"],
    Map
  ],
  [
    "02",
    "Launch Targeted Meta Ads",
    ["Audience targeting", "Ad creation", "Campaign setup", "Lead generation systems"],
    Zap
  ],
  [
    "03",
    "Optimize For Better Results",
    ["Performance tracking", "Data analysis", "Campaign optimization", "Scaling opportunities"],
    BarChart3
  ]
];

const benefitCards: Array<[string, LucideIcon]> = [
  ["More Consistent Leads", CalendarCheck],
  ["Better Quality Prospects", ShieldCheck],
  ["Less Dependence On Referrals", Users],
  ["More Predictable Growth", TrendingUp],
  ["More Time To Focus On Running Your Business", BriefcaseBusiness]
];

const bonusCards: Array<[string, string, LucideIcon]> = [
  ["Lead Flow Audit", "A clear review of where prospects currently drop off.", Search],
  ["Competitor Positioning Review", "A practical look at how your market is being won.", Users],
  ["90-Day Growth Roadmap", "A focused plan for the next stage of acquisition.", Map]
];

const authorityCards: Array<[string, LucideIcon]> = [
  ["Strategic approach", Compass],
  ["Customer acquisition system", Target],
  ["Focus on predictable growth", TrendingUp],
  ["Clear performance thinking", BarChart3]
];

const faqs = [
  {
    question: "How much Meta Ads budget do I need to start?",
    answer:
      "Most businesses should have enough budget to generate useful data consistently. On the strategy call, we'll review your goals, market, offer, and current lead value before recommending a realistic starting point."
  },
  {
    question: "How long does it take to see leads?",
    answer:
      "Some campaigns generate inquiries quickly, while others need testing and refinement. The first phase focuses on signal quality, message fit, and building a repeatable system rather than chasing random spikes."
  },
  {
    question: "What industries do you work with?",
    answer:
      "The system is best suited for service businesses, local companies, consultants, and growth-focused operators who can handle qualified inbound inquiries and want a clearer acquisition process."
  },
  {
    question: "Is this just campaign management?",
    answer:
      "No. Campaign setup is only one part of the work. The focus is strategy, positioning, funnel flow, creative direction, tracking, optimization, and better decision-making."
  },
  {
    question: "What happens on the free strategy call?",
    answer:
      "We'll review your current marketing, identify the biggest lead-flow constraints, and map practical opportunities for more predictable customer acquisition."
  },
  {
    question: "Can this work if I've tried ads before?",
    answer:
      "Yes, especially if previous campaigns lacked a clear offer, audience strategy, tracking, or optimization process. We'll inspect what happened before recommending the next move."
  },
  {
    question: "Do you create ad copy and creative strategy?",
    answer:
      "Yes. Messaging, offer positioning, ad copy, and creative direction are part of the system because they heavily influence lead quality and conversion."
  },
  {
    question: "Do you guarantee results?",
    answer:
      "No responsible strategist can guarantee exact outcomes. The goal is to build a disciplined system, improve campaign economics, and make growth decisions from data instead of guesswork."
  }
];

const objections = [
  {
    title: "I've Tried Ads Before",
    answer:
      "That usually means you tried media buying without a complete acquisition system. We look at the offer, audience, messaging, funnel, and tracking before scaling spend."
  },
  {
    title: "What If My Industry Is Different?",
    answer:
      "Every market has its own buying psychology. The strategy phase is built to understand your customers, competitive pressure, and what makes prospects raise their hand."
  },
  {
    title: "What If This Doesn't Work?",
    answer:
      "The process is designed to reduce uncertainty early. We test, measure, and optimize so decisions are based on evidence, not hope."
  }
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 }
};

function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <a
      href="#home"
      className="group flex items-center rounded-md border border-transparent transition hover:border-[#d1e9ff]"
      aria-label="Bristee Meta Ads Expert home"
    >
      <span className={`flex items-center rounded-md bg-white px-2 shadow-sm ring-1 ring-[#d1e9ff] ${compact ? "h-12 w-40" : "h-14 w-44 sm:w-52"}`}>
        <Image
          src="/bristee-logo-themed.png"
          alt="Bristee Meta Ads Expert"
          width={502}
          height={176}
          priority
          className="h-auto w-full object-contain"
        />
      </span>
    </a>
  );
}

function SectionIntro({
  eyebrow,
  title,
  copy
}: {
  eyebrow?: string;
  title: string;
  copy?: string;
}) {
  return (
    <motion.div
      className="mx-auto mb-10 max-w-3xl text-center"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={fadeUp}
      transition={{ duration: 0.55 }}
    >
      {eyebrow ? (
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#1877f2]">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-[var(--font-manrope)] text-3xl font-bold tracking-tight text-[#0b2a5b] sm:text-4xl">
        {title}
      </h2>
      {copy ? <p className="mt-4 text-lg leading-8 text-[#475467]">{copy}</p> : null}
    </motion.div>
  );
}

function CTAButton({
  href = "#contact",
  children,
  secondary = false
}: {
  href?: string;
  children: React.ReactNode;
  secondary?: boolean;
}) {
  return (
    <a
      href={href}
      className={`group inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-5 text-sm font-semibold transition ${
        secondary
          ? "border border-[#d0d5dd] bg-white text-[#0b2a5b] hover:border-[#1877f2] hover:text-[#1877f2]"
          : "bg-[#039855] text-white shadow-lg shadow-emerald-700/15 hover:bg-[#027a48]"
      }`}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden />
    </a>
  );
}

function RevealCard({
  children,
  className = ""
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={fadeUp}
      transition={{ duration: 0.5 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Accordion({
  items
}: {
  items: Array<{ title?: string; question?: string; answer: string }>;
}) {
  const [open, setOpen] = useState(0);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const title = item.title ?? item.question ?? "";
        const isOpen = open === index;

        return (
          <div key={title} className="rounded-lg border border-[#e4e7ec] bg-white">
            <button
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-[#0b2a5b]"
              onClick={() => setOpen(isOpen ? -1 : index)}
              aria-expanded={isOpen}
            >
              <span>{title}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#1877f2] transition ${isOpen ? "rotate-180" : ""}`}
                aria-hidden
              />
            </button>
            {isOpen ? <p className="px-5 pb-5 leading-7 text-[#475467]">{item.answer}</p> : null}
          </div>
        );
      })}
    </div>
  );
}

export function LandingPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);

  return (
    <main id="home" className="overflow-hidden bg-white">
      <header className="sticky top-0 z-50 border-b border-[#e4e7ec]/80 bg-white/88 backdrop-blur-xl">
        <nav className="section-shell flex min-h-16 items-center justify-between gap-4">
          <BrandLogo />
          <div className="hidden items-center gap-6 lg:flex">
            {navItems.map(([label, id]) => (
              <a key={id} href={`#${id}`} className="text-sm font-medium text-[#475467] transition hover:text-[#1877f2]">
                {label}
              </a>
            ))}
          </div>
          <CTAButton>Book Free Strategy Call</CTAButton>
        </nav>
      </header>

      <section className="grid-bg relative border-b border-[#e4e7ec]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(24,119,242,0.14),transparent_32%),linear-gradient(180deg,rgba(245,250,255,0.78),rgba(255,255,255,0.96))]" />
        <div className="section-shell relative grid min-h-[calc(100vh-64px)] items-center gap-12 py-16 lg:grid-cols-[1.08fr_0.92fr]">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.6 }}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-md border border-[#b2ddff] bg-white px-3 py-2 text-sm font-semibold text-[#0b2a5b]">
              <Sparkles className="h-4 w-4 text-[#1877f2]" aria-hidden />
              Meta Ads Expert for predictable customer acquisition
            </div>
            <h1 className="text-balance font-[var(--font-manrope)] text-4xl font-extrabold tracking-tight text-[#0b2a5b] sm:text-5xl lg:text-6xl">
              Stop Wondering Where Your Next Customer Will Come From
            </h1>
            <p className="mt-6 max-w-2xl text-xl font-semibold leading-8 text-[#1877f2]">
              Get a Predictable Flow of Qualified Leads With a Proven Meta Ads Growth System
            </p>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#475467]">
              No more relying on referrals. No more random social media posting. No more wasting money on marketing that doesn&apos;t produce results.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CTAButton>Book Free Strategy Call</CTAButton>
              <CTAButton href="#results" secondary>
                View Results
              </CTAButton>
            </div>
            <div className="mt-8 grid gap-3 text-sm font-semibold text-[#344054] sm:grid-cols-2">
              {["Meta Ads Expert", "Lead Generation Specialist", "Customer Acquisition Systems", "Results-Driven Strategy"].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#039855]" aria-hidden />
                  {item}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="premium-ring relative mx-auto w-full max-w-md rounded-lg border border-[#e4e7ec] bg-white p-4"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-md bg-gradient-to-br from-[#d1e9ff] via-white to-[#d1fadf]">
              <div className="flex h-full flex-col justify-between p-6">
                <div className="flex justify-end">
                  <div className="rounded-md bg-white/86 px-3 py-2 text-sm font-semibold text-[#0b2a5b] shadow-sm">
                    Profile Image
                  </div>
                </div>
                <div className="mx-auto h-44 w-44 rounded-full border-8 border-white bg-[linear-gradient(145deg,#0b2a5b,#1877f2)] shadow-2xl" />
                <div className="rounded-lg bg-white/92 p-5 shadow-xl">
                  <p className="text-sm font-semibold text-[#1877f2]">Live growth dashboard</p>
                  <div className="mt-4 grid grid-cols-3 gap-3">
                    {["+38%", "124", "4.7x"].map((metric, index) => (
                      <div key={metric} className="rounded-md bg-[#f8fafc] p-3 text-center">
                        <p className="font-[var(--font-manrope)] text-xl font-extrabold text-[#0b2a5b]">{metric}</p>
                        <p className="mt-1 text-xs text-[#667085]">{["Lead lift", "Inquiries", "ROAS"][index]}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="section-shell">
          <SectionIntro
            title="Sound Familiar?"
            copy="You know your business delivers great results. But you're still asking yourself: 'Where will next month's customers come from?'"
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {painPoints.map((point, index) => (
              <RevealCard key={point} className="premium-ring rounded-lg border border-[#e4e7ec] bg-white p-5">
                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-md bg-[#eff8ff] text-[#1877f2]">
                  {[Clock, Search, Users, Megaphone, TrendingUp].map((Icon, iconIndex) =>
                    iconIndex === index ? <Icon key={point} className="h-5 w-5" aria-hidden /> : null
                  )}
                </div>
                <p className="leading-7 text-[#344054]">{point}</p>
              </RevealCard>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[#e4e7ec] bg-[#f8fafc] py-20">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionIntro
            eyebrow="The real constraint"
            title="The Real Problem Isn't Your Business"
            copy="It is the absence of a repeatable customer acquisition system. Word-of-mouth, random marketing tactics, guesswork, inconsistent lead flow, and unpredictable growth keep even strong businesses stuck."
          />
          <RevealCard className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-[#fedf89] bg-white p-6">
              <h3 className="mb-5 font-[var(--font-manrope)] text-xl font-bold text-[#93370d]">Without System</h3>
              {["Waiting on referrals", "Random posts and boosts", "No clear lead source", "Hard to forecast revenue"].map((item) => (
                <p key={item} className="mb-3 flex gap-2 text-[#475467]">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#f79009]" />
                  {item}
                </p>
              ))}
            </div>
            <div className="rounded-lg border border-[#abefc6] bg-white p-6 shadow-xl shadow-emerald-700/10">
              <h3 className="mb-5 font-[var(--font-manrope)] text-xl font-bold text-[#027a48]">With System</h3>
              {["Clear audience strategy", "Campaigns built around intent", "Measurable lead flow", "Better scaling decisions"].map((item) => (
                <p key={item} className="mb-3 flex gap-2 text-[#475467]">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#039855]" aria-hidden />
                  {item}
                </p>
              ))}
            </div>
          </RevealCard>
        </div>
      </section>

      <section className="py-20">
        <div className="section-shell">
          <SectionIntro
            eyebrow="The solution"
            title="Introducing The Predictable Lead Generation System"
            copy="This is not just Meta Ads management. It is a complete customer acquisition system designed to attract, qualify, and generate leads consistently."
          />
          <div className="grid gap-5 md:grid-cols-4">
            {solutionStages.map(([title, copy, Icon]) => (
              <RevealCard key={title} className="rounded-lg border border-[#e4e7ec] bg-white p-6 text-center">
                <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-md bg-[#eff8ff] text-[#1877f2]">
                  <Icon className="h-6 w-6" aria-hidden />
                </div>
                <h3 className="font-[var(--font-manrope)] text-xl font-bold text-[#0b2a5b]">{title}</h3>
                <p className="mt-3 leading-7 text-[#475467]">{copy}</p>
              </RevealCard>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="border-y border-[#e4e7ec] bg-[#f8fafc] py-20">
        <div className="section-shell">
          <SectionIntro title="How It Works" copy="A focused three-step process built to understand your market, launch with intent, and optimize from real performance data." />
          <div className="grid gap-5 lg:grid-cols-3">
            {processSteps.map(([step, title, list, Icon]) => (
              <RevealCard key={step} className="premium-ring rounded-lg border border-[#e4e7ec] bg-white p-7">
                <div className="mb-6 flex items-center justify-between">
                  <span className="font-[var(--font-manrope)] text-4xl font-extrabold text-[#d1e9ff]">{step}</span>
                  <div className="flex h-12 w-12 items-center justify-center rounded-md bg-[#0b2a5b] text-white">
                    <Icon className="h-6 w-6" aria-hidden />
                  </div>
                </div>
                <h3 className="font-[var(--font-manrope)] text-2xl font-bold text-[#0b2a5b]">{title}</h3>
                <ul className="mt-5 space-y-3">
                  {list.map((item) => (
                    <li key={item} className="flex gap-2 text-[#475467]">
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#039855]" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </RevealCard>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="section-shell">
          <SectionIntro title="What This Can Help You Achieve" />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {benefitCards.map(([title, Icon]) => (
              <RevealCard key={title} className="rounded-lg border border-[#e4e7ec] bg-white p-6">
                <Icon className="mb-5 h-7 w-7 text-[#1877f2]" aria-hidden />
                <h3 className="font-[var(--font-manrope)] text-lg font-bold text-[#0b2a5b]">{title}</h3>
              </RevealCard>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[#e4e7ec] bg-[#0b2a5b] py-20 text-white">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#84caff]">What&apos;s included</p>
            <h2 className="font-[var(--font-manrope)] text-3xl font-bold tracking-tight sm:text-4xl">
              Everything You Need To Build A Predictable Customer Acquisition System
            </h2>
            <p className="mt-5 text-lg leading-8 text-[#d1e9ff]">
              Strategy, campaign architecture, creative direction, funnel thinking, tracking, and optimization under one focused growth process.
            </p>
          </div>
          <RevealCard className="grid gap-3 sm:grid-cols-2">
            {included.map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-md border border-white/12 bg-white/8 p-4">
                <Check className="h-5 w-5 shrink-0 text-[#6ce9a6]" aria-hidden />
                <span className="font-medium">{item}</span>
              </div>
            ))}
          </RevealCard>
        </div>
      </section>

      <section className="py-20">
        <div className="section-shell">
          <SectionIntro eyebrow="Exclusive bonuses" title="Added Strategy Assets For Faster Clarity" />
          <div className="grid gap-5 md:grid-cols-3">
            {bonusCards.map(([title, copy, Icon]) => (
              <RevealCard key={title} className="premium-ring rounded-lg border border-[#e4e7ec] bg-white p-7">
                <Icon className="mb-5 h-7 w-7 text-[#039855]" aria-hidden />
                <h3 className="font-[var(--font-manrope)] text-xl font-bold text-[#0b2a5b]">{title}</h3>
                <p className="mt-3 leading-7 text-[#475467]">{copy}</p>
              </RevealCard>
            ))}
          </div>
        </div>
      </section>

      <section id="results" className="border-y border-[#e4e7ec] bg-[#f8fafc] py-20">
        <div className="section-shell">
          <SectionIntro title="Real Results" copy="Professional case study placeholders ready for verified client metrics, industry context, and campaign outcomes." />
          <div className="grid gap-5 lg:grid-cols-3">
            {[1, 2, 3].map((number) => (
              <RevealCard key={number} className="rounded-lg border border-[#e4e7ec] bg-white p-6">
                <div className="mb-5 flex items-center justify-between">
                  <p className="text-sm font-semibold text-[#1877f2]">Case Study {number}</p>
                  <CircleDollarSign className="h-6 w-6 text-[#039855]" aria-hidden />
                </div>
                <div className="mb-6 grid grid-cols-2 gap-3">
                  {["Metric", "Metric"].map((label, index) => (
                    <div key={`${number}-${index}`} className="rounded-md bg-[#eff8ff] p-4">
                      <p className="font-[var(--font-manrope)] text-2xl font-extrabold text-[#0b2a5b]">--%</p>
                      <p className="mt-1 text-sm text-[#475467]">{label}</p>
                    </div>
                  ))}
                </div>
                {["Client Type", "Challenge", "Solution", "Results"].map((label) => (
                  <div key={label} className="border-t border-[#e4e7ec] py-3">
                    <p className="text-sm font-semibold text-[#0b2a5b]">{label}</p>
                    <p className="mt-1 text-sm leading-6 text-[#667085]">Placeholder for verified client details.</p>
                  </div>
                ))}
              </RevealCard>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="py-20">
        <div className="section-shell">
          <SectionIntro title="What Clients Say" />
          <div className="grid gap-5 md:grid-cols-3">
            {[
              "Before working with them, most of our leads came from referrals. Now we have a steady flow of inquiries every week.",
              "We had tried ads before and got poor results. This time there was an actual strategy behind everything.",
              "The biggest difference is predictability. We finally know where our leads are coming from."
            ].map((quote) => (
              <RevealCard key={quote} className="premium-ring rounded-lg border border-[#e4e7ec] bg-white p-7">
                <MessageSquare className="mb-6 h-7 w-7 text-[#1877f2]" aria-hidden />
                <blockquote className="leading-8 text-[#344054]">&quot;{quote}&quot;</blockquote>
                <p className="mt-6 font-semibold text-[#0b2a5b]">Business Owner</p>
              </RevealCard>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[#e4e7ec] bg-[#f8fafc] py-20">
        <div className="section-shell grid gap-12 lg:grid-cols-2 lg:items-start">
          <SectionIntro
            eyebrow="Common concerns"
            title="Straight Answers Before You Book"
            copy="The strategy is persuasive, but never careless. Every recommendation should match your market, numbers, and capacity."
          />
          <RevealCard>
            <Accordion items={objections} />
          </RevealCard>
        </div>
      </section>

      <section className="py-20">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#1877f2]">Why choose me</p>
            <h2 className="font-[var(--font-manrope)] text-3xl font-bold tracking-tight text-[#0b2a5b] sm:text-4xl">
              Why Business Owners Choose Me
            </h2>
            <p className="mt-5 text-lg leading-8 text-[#475467]">
              Not another freelancer. Not another generic agency. The work is strategic, measured, and focused on customer acquisition systems that help create more predictable growth.
            </p>
          </div>
          <RevealCard className="grid gap-4 sm:grid-cols-2">
            {authorityCards.map(([title, Icon]) => (
              <div key={title} className="rounded-lg border border-[#e4e7ec] bg-white p-6">
                <Icon className="mb-4 h-6 w-6 text-[#039855]" aria-hidden />
                <h3 className="font-[var(--font-manrope)] text-lg font-bold text-[#0b2a5b]">{title}</h3>
              </div>
            ))}
          </RevealCard>
        </div>
      </section>

      <section id="faq" className="border-y border-[#e4e7ec] bg-[#f8fafc] py-20">
        <div className="section-shell">
          <SectionIntro title="FAQ" copy="Answers to the questions business owners usually ask before building a Meta Ads lead generation system." />
          <div className="mx-auto max-w-3xl">
            <Accordion items={faqs} />
          </div>
        </div>
      </section>

      <section className="bg-[#0b2a5b] py-20 text-white">
        <div className="section-shell text-center">
          <p className="mx-auto mb-5 inline-flex rounded-md bg-white/10 px-3 py-2 text-sm font-semibold text-[#6ce9a6]">
            Limited Client Openings Available
          </p>
          <h2 className="mx-auto max-w-4xl font-[var(--font-manrope)] text-3xl font-bold tracking-tight sm:text-5xl">
            Ready To Stop Guessing Where Your Next Customer Will Come From?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[#d1e9ff]">
            Book your free growth strategy call today. We&apos;ll review your current marketing, identify growth opportunities, and show you what&apos;s preventing consistent lead flow.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <CTAButton>Book Free Strategy Call</CTAButton>
            <CTAButton href="#contact" secondary>
              Get More Qualified Leads
            </CTAButton>
          </div>
        </div>
      </section>

      <section id="contact" className="py-20">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#1877f2]">Contact</p>
            <h2 className="font-[var(--font-manrope)] text-3xl font-bold tracking-tight text-[#0b2a5b] sm:text-4xl">
              Request Your Free Strategy Call
            </h2>
            <p className="mt-5 text-lg leading-8 text-[#475467]">
              Share a few details about your business and current marketing. You&apos;ll get a practical review of what is blocking consistent lead flow.
            </p>
            <div className="mt-8 space-y-4 text-[#344054]">
              <p className="flex items-center gap-3"><Mail className="h-5 w-5 text-[#1877f2]" aria-hidden /> bristeetest@gmail.com</p>
              <p className="flex items-center gap-3"><Phone className="h-5 w-5 text-[#1877f2]" aria-hidden /> Available for qualified strategy calls</p>
            </div>
          </div>
          <form
            className="premium-ring overflow-hidden rounded-lg border border-[#d1e9ff] bg-white"
            aria-label="Strategy call request form"
            onSubmit={(event) => {
              event.preventDefault();
              setFormSubmitted(true);
            }}
          >
            <div className="bg-[linear-gradient(135deg,#0b2a5b,#1877f2_68%,#039855)] p-6 text-white">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#d1e9ff]">
                    Free strategy call
                  </p>
                  <h3 className="mt-2 font-[var(--font-manrope)] text-2xl font-bold">
                    Let&apos;s map your next lead-flow opportunity
                  </h3>
                </div>
                <CalendarCheck className="h-8 w-8 shrink-0 text-[#6ce9a6]" aria-hidden />
              </div>
              <p className="mt-4 leading-7 text-[#eef4ff]">
                Send your details and I&apos;ll review your current marketing before the call.
              </p>
            </div>
            <div className="grid gap-4 p-6 sm:grid-cols-2">
              {["Name", "Email", "Business Name", "Phone"].map((label) => (
                <label key={label} className="text-sm font-semibold text-[#344054]">
                  {label}
                  <input
                    className="mt-2 h-12 w-full rounded-md border border-[#d0d5dd] bg-[#fbfdff] px-3 text-[#101828] outline-none transition placeholder:text-[#98a2b3] focus:border-[#039855] focus:bg-white focus:ring-4 focus:ring-[#d1fadf]"
                    type={label === "Email" ? "email" : label === "Phone" ? "tel" : "text"}
                    name={label.toLowerCase().replaceAll(" ", "-")}
                    placeholder={label === "Email" ? "you@business.com" : label}
                    required={label !== "Phone"}
                  />
                </label>
              ))}
              <label className="block text-sm font-semibold text-[#344054] sm:col-span-2">
                Message
                <textarea
                  className="mt-2 min-h-36 w-full resize-y rounded-md border border-[#d0d5dd] bg-[#fbfdff] p-3 text-[#101828] outline-none transition placeholder:text-[#98a2b3] focus:border-[#039855] focus:bg-white focus:ring-4 focus:ring-[#d1fadf]"
                  name="message"
                  placeholder="Tell me about your business, current lead flow, and what you want to improve."
                  required
                />
              </label>
              <button
                type="submit"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-[linear-gradient(135deg,#039855,#0b2a5b)] px-5 text-sm font-semibold text-white shadow-lg shadow-emerald-700/20 transition hover:translate-y-[-1px] hover:shadow-xl hover:shadow-emerald-700/25 sm:col-span-2"
              >
                Request Your Free Strategy Call
                <ArrowRight className="h-4 w-4" aria-hidden />
              </button>
              {formSubmitted ? (
                <p className="rounded-md border border-[#abefc6] bg-[#ecfdf3] px-4 py-3 text-sm font-semibold text-[#027a48] sm:col-span-2" role="status">
                  Request received. I&apos;ll review your details and follow up with next steps.
                </p>
              ) : null}
            </div>
          </form>
        </div>
      </section>

      <footer className="border-t border-[#e4e7ec] bg-[#f8fafc] py-10">
        <div className="section-shell flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-md">
            <BrandLogo compact />
            <p className="mt-4 leading-7 text-[#475467]">
              Meta Ads strategy and lead generation systems for business owners who want clearer, more predictable customer acquisition.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            {navItems.map(([label, id]) => (
              <a key={id} href={`#${id}`} className="text-sm font-medium text-[#475467] hover:text-[#1877f2]">
                {label}
              </a>
            ))}
            <a href="https://www.facebook.com" aria-label="Facebook" className="text-[#1877f2]">
              <Facebook className="h-5 w-5" aria-hidden />
            </a>
          </div>
        </div>
        <div className="section-shell mt-8 border-t border-[#e4e7ec] pt-6 text-sm text-[#667085]">
          Copyright © 2026 Bristee Meta Ads Expert. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
