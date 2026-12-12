"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  ShieldCheck,
  GitBranch,
  FileCode2,
  TrendingUp,
  ArrowUpRight,
  Globe2,
  Check,
} from "lucide-react";
import { locations, services, industries } from "@/data/company";
import { techGroups } from "@/data/technologies";

const profileStats = [
  {
    value: "2021",
    label: "Building Since",
    sub: "Focused on practical business technology",
  },
  {
    value: `${locations.length} Hubs`,
    label: "Global Presence",
    sub: "Los Angeles, USA & Surat, India",
  },
  {
    value: `${services.length}+`,
    label: "Core Services",
    sub: "Engineering, Local AI, Cloud & Growth",
  },
  {
    value: `${industries.length}`,
    label: "Industries Served",
    sub: `${techGroups.length} specialized technology domains`,
  },
];

const standards = [
  {
    id: "privacy",
    title: "Privacy & Data Control",
    icon: ShieldCheck,
    headline: "Your data stays yours—especially with AI.",
    description:
      "Whether deploying a web platform or a self-hosted local AI assistant, we design access rules, data boundaries, and deployment choices around your security requirements.",
    points: [
      "Local & self-hosted AI options (Ollama / llama.cpp)",
      "Role-based access control & audit-ready workflows",
      "Clean separation between staging and production data",
    ],
  },
  {
    id: "visibility",
    title: "Transparent Milestones",
    icon: GitBranch,
    headline: "No black boxes. Clear progress every week.",
    description:
      "You see working software in staging early and often, with shared milestone tracking so priorities can adapt as real feedback comes in.",
    points: [
      "Defined scope before heavy engineering begins",
      "Regular sprint demos with your core stakeholders",
      "Direct communication with the builders on your project",
    ],
  },
  {
    id: "ownership",
    title: "Clean Handover & Ownership",
    icon: FileCode2,
    headline: "Built for your team to own and extend.",
    description:
      "We write maintainable, well-documented code and hand over repositories, infrastructure configs, and runbooks so you are never locked in.",
    points: [
      "Full source code & documentation handover",
      "Automated testing & CI/CD deployment pipelines",
      "Team training and operational walkthroughs",
    ],
  },
  {
    id: "growth",
    title: "Product + Growth Alignment",
    icon: TrendingUp,
    headline: "Engineering and digital growth under one roof.",
    description:
      "Launching a product is only half the journey. We connect technical SEO, analytics, and campaign landing experiences directly to your product stack.",
    points: [
      "Core Web Vitals & technical SEO built into releases",
      "Clean conversion tracking across web & ads",
      "Continuous iteration based on real user behavior",
    ],
  },
];

const milestones = [
  {
    period: "2021",
    title: "Foundation",
    detail:
      "Started VajraTech Labs with a focus on custom web applications and practical business tools.",
  },
  {
    period: "2022 – 2023",
    title: "Full-Stack & Cloud",
    detail:
      "Expanded into end-to-end ERP/CRM systems, mobile apps, API integrations, and cloud infrastructure.",
  },
  {
    period: "2024 – 2025",
    title: "Data & Growth Integration",
    detail:
      "Unified product engineering with data pipelines, technical SEO, and measurable digital marketing.",
  },
  {
    period: "2026+",
    title: "Local AI & Private Workflows",
    detail:
      "Helping teams run private RAG assistants, document search, and workflow automation on their own infrastructure.",
  },
];

export function ProfileStatsBar() {
  return (
    <section className="border-b border-[#dfe5e4] bg-[#f8faf8]">
      <div className="container py-8 sm:py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {profileStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl bg-white border border-[#dfe5e4] p-4 sm:p-5 shadow-xs"
            >
              <div className="text-2xl sm:text-3xl font-extrabold text-[#173747] tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#ae623c] mt-1">
                {stat.label}
              </div>
              <div className="text-xs text-[#63727a] mt-1 leading-snug">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProfilePresenceAndStandards() {
  const [activeTab, setActiveTab] = useState(standards[0].id);
  const current = standards.find((s) => s.id === activeTab) || standards[0];
  const Icon = current.icon;

  return (
    <section className="container section space-y-14">
      {/* Global Footprint + Engineering Standards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Global Presence */}
        <div className="lg:col-span-5 space-y-5">
          <div>
            <p className="eyebrow">GLOBAL PRESENCE</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#17323f]">
              Two hubs. One connected team.
            </h2>
            <p className="text-sm text-[#63727a] mt-2 leading-relaxed">
              Operating across the United States and India gives our clients
              responsive collaboration, overlapping work hours, and dedicated
              engineering depth.
            </p>
          </div>

          <div className="space-y-3">
            {locations.map((loc) => (
              <div
                key={loc.id}
                className="rounded-2xl border border-[#dfe5e4] bg-white p-5 shadow-xs flex items-start gap-3.5"
              >
                <span className="w-10 h-10 rounded-xl bg-[#f1f5f0] border border-[#e2e9e1] grid place-items-center text-[#173747] shrink-0">
                  <MapPin size={18} />
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-[#17323f]">
                      {loc.label}
                    </h3>
                    <span className="px-2 py-0.5 rounded-full bg-[#f5f7f3] text-[10px] font-semibold text-[#ae623c]">
                      {loc.country}
                    </span>
                  </div>
                  <p className="text-xs text-[#63727a] mt-1 leading-relaxed">
                    {loc.lines.join(", ")}
                  </p>
                  <a
                    href={`tel:${loc.telephone}`}
                    className="inline-block text-xs font-semibold text-[#173747] hover:text-[#ae623c] mt-2"
                  >
                    {loc.phone}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Interactive Engineering & Delivery Standards */}
        <div className="lg:col-span-7 rounded-2xl border border-[#dfe5e4] bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#ae623c] mb-3">
            <Globe2 size={14} />
            <span>WHY TEAMS PARTNER WITH US</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-[#17323f] mb-6">
            Principles behind every engagement.
          </h3>

          {/* Interactive Tabs */}
          <div
            className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6"
            role="tablist"
            aria-label="Engineering standards"
          >
            {standards.map((s) => {
              const selected = s.id === activeTab;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(s.id)}
                  className={`px-4 py-3 rounded-xl text-left text-xs font-semibold border transition-all ${
                    selected
                      ? "bg-[#173747] text-white border-[#173747] shadow-xs"
                      : "bg-[#f7f9f7] text-[#17323f] border-[#dfe5e4] hover:border-[#ae623c]/60"
                  }`}
                >
                  {s.title}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              role="tabpanel"
              className="rounded-xl bg-[#f8faf8] border border-[#e6ece7] p-5 sm:p-6 space-y-4"
            >
              <div className="flex items-start gap-3">
                <span className="w-10 h-10 rounded-xl bg-white border border-[#dfe5e4] grid place-items-center text-[#ae623c] shrink-0">
                  <Icon size={20} />
                </span>
                <div>
                  <h4 className="text-base font-bold text-[#17323f]">
                    {current.headline}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#63727a] mt-1 leading-relaxed">
                    {current.description}
                  </p>
                </div>
              </div>

              <ul className="space-y-2 pt-2 border-t border-[#e6ece7]">
                {current.points.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2 text-xs sm:text-sm text-[#17323f]"
                  >
                    <Check
                      size={15}
                      className="text-[#ae623c] shrink-0 mt-0.5"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>

          <div className="mt-5 pt-4 border-t border-[#eef2ef] flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-[#63727a]">
              Want to see how we structure engagements?
            </span>
            <Link href="/pricing" className="text-link !mt-0 text-xs font-bold">
              View engagement models <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </div>

      {/* Evolution Timeline */}
      <div className="rounded-2xl border border-[#dfe5e4] bg-[#173747] text-white p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#e5a988] mb-1.5">
              OUR EVOLUTION
            </p>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Growing with the technology our clients need.
            </h3>
          </div>
          <Link
            href="/industries"
            className="text-xs font-semibold text-[#e5a988] hover:text-white inline-flex items-center gap-1"
          >
            Explore industries we serve <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {milestones.map((m) => (
            <div
              key={m.period}
              className="rounded-xl bg-white/8 border border-white/12 p-4 space-y-2"
            >
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/10 text-[11px] font-bold text-[#e5a988]">
                {m.period}
              </span>
              <h4 className="text-sm font-bold text-white">{m.title}</h4>
              <p className="text-xs text-white/75 leading-relaxed">
                {m.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
