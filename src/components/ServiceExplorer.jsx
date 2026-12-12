"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Check,
  ArrowUpRight,
  X,
  ChevronLeft,
  ChevronRight,
  Clock,
  Target,
  CheckCircle2,
  LayoutGrid,
  PanelLeft,
} from "lucide-react";
import { services } from "@/data/company";
import { ServiceIcon } from "@/components/Marketing";

const groups = [
  {
    name: "All services",
    summary:
      "Select any service to inspect capabilities, timeline, and expected outcomes.",
    ids: [],
  },
  {
    name: "Digital products",
    summary:
      "Design and build digital products from prototype through a dependable launch.",
    ids: ["web", "software", "mobile", "ui-ux", "ecommerce"],
  },
  {
    name: "AI & data",
    summary:
      "Put your data and AI to work with practical, private systems tied to real workflows.",
    ids: ["ai-ml", "local-ai", "data"],
  },
  {
    name: "Platforms & engineering",
    summary:
      "Connect, modernize, and support the technology your teams rely on every day.",
    ids: ["cloud", "integration", "qa", "modernization", "consulting"],
  },
  {
    name: "Marketing & growth",
    summary:
      "Improve how customers find and engage with your business across search and paid channels.",
    ids: ["seo", "social-ads", "digital-marketing"],
  },
];

const serviceMeta = {
  web: {
    idealFor: "Businesses needing a fast, high-converting web presence or portal",
    timeline: "3 – 8 weeks",
    outcome: "Accessible, SEO-ready web application built for speed and clarity.",
  },
  software: {
    idealFor: "Teams outgrowing spreadsheets or disconnected off-the-shelf tools",
    timeline: "6 – 16 weeks",
    outcome: "Tailored ERP, CRM, or operations platform shaped around your workflow.",
  },
  "ai-ml": {
    idealFor: "Organizations ready to automate repetitive analysis and triage",
    timeline: "4 – 10 weeks",
    outcome: "Evaluated AI workflows with measurable accuracy and human oversight.",
  },
  "ui-ux": {
    idealFor: "Product teams validating an idea or simplifying a complex interface",
    timeline: "2 – 5 weeks",
    outcome: "Interactive prototypes, user flows, and a reusable design system.",
  },
  cloud: {
    idealFor: "Growing products that need reliable deployments, uptime, and backups",
    timeline: "2 – 6 weeks",
    outcome: "Automated CI/CD, resilient cloud architecture, and cost visibility.",
  },
  mobile: {
    idealFor: "Customer or field teams needing iOS and Android access on the go",
    timeline: "6 – 14 weeks",
    outcome: "Responsive cross-platform mobile apps connected to your backend.",
  },
  ecommerce: {
    idealFor: "Retail & wholesale brands unifying storefront, payment, and stock",
    timeline: "4 – 10 weeks",
    outcome: "Smooth checkout experience synced with inventory and fulfillment.",
  },
  data: {
    idealFor: "Leaders combining scattered reports into one reliable source of truth",
    timeline: "4 – 10 weeks",
    outcome: "Clean data pipelines and clear operational dashboards.",
  },
  integration: {
    idealFor: "Companies eliminating manual copy-pasting between CRM, ERP, and billing",
    timeline: "2 – 6 weeks",
    outcome: "Reliable APIs and event-driven automations with monitoring.",
  },
  qa: {
    idealFor: "Teams shipping frequent updates who want fewer production regressions",
    timeline: "2 – 4 weeks",
    outcome: "Automated test coverage and clear release-readiness checks.",
  },
  modernization: {
    idealFor: "Businesses running critical workflows on aging, hard-to-maintain systems",
    timeline: "6 – 16 weeks",
    outcome: "Phased migration that improves speed without disrupting daily work.",
  },
  consulting: {
    idealFor: "Founders & leaders planning an MVP, architecture shift, or vendor audit",
    timeline: "1 – 3 weeks",
    outcome: "Actionable technical roadmap, realistic scope, and cost clarity.",
  },
  "local-ai": {
    idealFor: "Teams with strict privacy or offline needs for internal documents",
    timeline: "3 – 8 weeks",
    outcome: "Self-hosted RAG assistant with source citations and access rules.",
  },
  seo: {
    idealFor: "Businesses looking to turn organic search into steady qualified leads",
    timeline: "Ongoing / 4-week audit",
    outcome: "Technical fixes, keyword architecture, and measurable search gains.",
  },
  "social-ads": {
    idealFor: "Brands seeking targeted lead generation across Meta and LinkedIn",
    timeline: "Ongoing / 2-week launch",
    outcome: "Conversion-tracked ad funnels with continuous creative optimization.",
  },
  "digital-marketing": {
    idealFor: "Teams aligning content, search, and paid campaigns under one strategy",
    timeline: "Ongoing",
    outcome: "Consistent brand messaging and clear attribution reporting.",
  },
};

export default function ServiceExplorer() {
  const [group, setGroup] = useState("All services");
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState("spotlight"); // "spotlight" | "grid"
  const [spotlightId, setSpotlightId] = useState(services[0].id);
  const [modalServiceId, setModalServiceId] = useState(null);

  useEffect(() => {
    function showLinkedService(event) {
      const anchor = event.target.closest?.("a[href]");
      if (!anchor) return;
      const target = new URL(anchor.href, window.location.href);
      const id = target.hash.slice(1);
      if (
        target.origin !== window.location.origin ||
        target.pathname !== "/services" ||
        !services.some((service) => service.id === id)
      ) {
        return;
      }
      setGroup("All services");
      setQuery("");
      setSpotlightId(id);
      requestAnimationFrame(() =>
        requestAnimationFrame(() =>
          document.getElementById(id)?.scrollIntoView({ block: "nearest" }),
        ),
      );
    }
    document.addEventListener("click", showLinkedService, true);
    return () => document.removeEventListener("click", showLinkedService, true);
  }, []);

  useEffect(() => {
    if (!modalServiceId) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setModalServiceId(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalServiceId]);

  const chosen = groups.find((g) => g.name === group);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return services.filter((s) => {
      const matchesGroup = !chosen.ids.length || chosen.ids.includes(s.id);
      const matchesQuery =
        !q ||
        `${s.title} ${s.description} ${s.features.join(" ")}`
          .toLowerCase()
          .includes(q);
      return matchesGroup && matchesQuery;
    });
  }, [chosen, query]);

  const activeSpotlight =
    filtered.find((s) => s.id === spotlightId) || filtered[0] || null;

  const modalService = services.find((s) => s.id === modalServiceId) || null;
  const modalIndex = modalService
    ? filtered.findIndex((s) => s.id === modalService.id)
    : -1;

  const resetAll = () => {
    setQuery("");
    setGroup("All services");
  };

  return (
    <div className="space-y-6">
      {/* Toolbar: Heading + Search + View Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="eyebrow">SERVICES, CLEARLY ORGANIZED</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#17323f]">
            Find the right way forward.
          </h2>
          <p className="text-sm text-[#63727a] mt-1.5 max-w-xl">
            {chosen.summary}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <label className="industry-search">
            <Search size={18} />
            <span className="sr-only">Search services</span>
            <input
              type="search"
              placeholder="Search local AI, SEO, web..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <div
            className="inline-flex rounded-xl border border-[#dfe5e4] bg-[#f7f9f7] p-1 self-start shrink-0"
            role="group"
            aria-label="View mode"
          >
            <button
              type="button"
              onClick={() => setViewMode("spotlight")}
              aria-pressed={viewMode === "spotlight"}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                viewMode === "spotlight"
                  ? "bg-white text-[#17323f] shadow-sm"
                  : "text-[#63727a] hover:text-[#17323f]"
              }`}
            >
              <PanelLeft size={14} />
              Explorer
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-pressed={viewMode === "grid"}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                viewMode === "grid"
                  ? "bg-white text-[#17323f] shadow-sm"
                  : "text-[#63727a] hover:text-[#17323f]"
              }`}
            >
              <LayoutGrid size={14} />
              Compact Grid
            </button>
          </div>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="industry-filters !my-0"
          role="group"
          aria-label="Service categories"
        >
          {groups.map((g) => (
            <button
              key={g.name}
              type="button"
              aria-pressed={g.name === group}
              onClick={() => setGroup(g.name)}
            >
              <span>{g.name}</span>
              <span className="service-filter-count">
                {g.name === "All services" ? services.length : g.ids.length}
              </span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 text-xs text-[#63727a]">
          <span role="status" aria-live="polite">
            <strong className="text-[#17323f]">{filtered.length}</strong> of{" "}
            {services.length} services
          </span>
          {(query || group !== "All services") && (
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1 font-semibold text-[#ae623c] hover:underline"
            >
              Reset <X size={13} />
            </button>
          )}
        </div>
      </div>

      {/* Empty State */}
      {!filtered.length && (
        <div className="industry-empty">
          <h3>No matching services</h3>
          <p>
            Try a different keyword, or reset the filters to explore everything.
          </p>
          <button type="button" className="button" onClick={resetAll}>
            Show all services
          </button>
        </div>
      )}

      {/* DEFAULT VIEW: Interactive Split Explorer (fits in one viewport) */}
      {filtered.length > 0 && viewMode === "spotlight" && activeSpotlight && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Compact Selector Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 max-h-[540px] overflow-y-auto pr-1">
            {filtered.map((s) => {
              const isSelected = activeSpotlight.id === s.id;
              const catName = groups.find((g) => g.ids.includes(s.id))?.name;
              return (
                <button
                  key={s.id}
                  id={s.id}
                  type="button"
                  onClick={() => setSpotlightId(s.id)}
                  className={`w-full text-left px-3.5 py-3 rounded-xl border transition-all flex items-center gap-3 ${
                    isSelected
                      ? "bg-[#173747] text-white border-[#173747] shadow-sm"
                      : "bg-white text-[#17323f] border-[#dfe5e4] hover:border-[#ae623c]/60 hover:bg-[#fafbfa]"
                  }`}
                >
                  <span
                    className={`w-9 h-9 rounded-lg grid place-items-center shrink-0 ${
                      isSelected
                        ? "bg-white/15 text-white"
                        : "bg-[#f1f5f0] text-[#17323f]"
                    }`}
                  >
                    <ServiceIcon name={s.icon} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="font-bold text-sm truncate">{s.title}</div>
                    <div
                      className={`text-[11px] truncate ${
                        isSelected ? "text-[#e5a988]" : "text-[#63727a]"
                      }`}
                    >
                      {catName}
                    </div>
                  </div>
                  <ChevronRight
                    size={16}
                    className={`shrink-0 transition-transform ${
                      isSelected
                        ? "text-white translate-x-0.5"
                        : "text-[#9aa7ae]"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Live Detail Panel */}
          <div className="lg:col-span-7 lg:sticky lg:top-28">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSpotlight.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
                className="rounded-2xl border border-[#dfe5e4] bg-white p-6 sm:p-8 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <span className="w-11 h-11 rounded-xl bg-[#f1f5f0] border border-[#e2e9e1] grid place-items-center text-[#17323f]">
                      <ServiceIcon name={activeSpotlight.icon} />
                    </span>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#ae623c]">
                        {
                          groups.find((g) => g.ids.includes(activeSpotlight.id))
                            ?.name
                        }
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold text-[#17323f]">
                        {activeSpotlight.title}
                      </h3>
                    </div>
                  </div>
                  {serviceMeta[activeSpotlight.id]?.timeline && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f5f7f3] text-xs font-semibold text-[#17323f]">
                      <Clock size={13} className="text-[#ae623c]" />
                      {serviceMeta[activeSpotlight.id].timeline}
                    </span>
                  )}
                </div>

                <p className="text-sm text-[#63727a] leading-relaxed mb-5">
                  {activeSpotlight.description}
                </p>

                {serviceMeta[activeSpotlight.id] && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                    <div className="rounded-xl bg-[#f7f9f7] border border-[#e6ece7] p-3.5">
                      <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#17323f] mb-1">
                        <Target size={13} className="text-[#ae623c]" />
                        Ideal For
                      </div>
                      <p className="text-xs text-[#63727a] leading-relaxed">
                        {serviceMeta[activeSpotlight.id].idealFor}
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#f7f9f7] border border-[#e6ece7] p-3.5">
                      <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#17323f] mb-1">
                        <CheckCircle2 size={13} className="text-[#ae623c]" />
                        Expected Outcome
                      </div>
                      <p className="text-xs text-[#63727a] leading-relaxed">
                        {serviceMeta[activeSpotlight.id].outcome}
                      </p>
                    </div>
                  </div>
                )}

                <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#63727a] mb-3">
                  Key Capabilities &amp; Deliverables
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
                  {activeSpotlight.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 text-sm text-[#17323f]"
                    >
                      <Check
                        size={15}
                        className="text-[#ae623c] shrink-0 mt-0.5"
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-5 border-t border-[#eef2ef] flex flex-wrap items-center justify-between gap-4">
                  <Link
                    href={`/contact?service=${activeSpotlight.id}`}
                    className="button"
                  >
                    Talk about this service <ArrowUpRight size={17} />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setModalServiceId(activeSpotlight.id)}
                    className="text-xs font-semibold text-[#63727a] hover:text-[#17323f]"
                  >
                    Expand details
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* ALTERNATE VIEW: Sleek 3-Column Compact Cards (no long bullet wall) */}
      {filtered.length > 0 && viewMode === "grid" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((s) => {
            const catName = groups.find((g) => g.ids.includes(s.id))?.name;
            const meta = serviceMeta[s.id];
            return (
              <article
                id={s.id}
                key={s.id}
                onClick={() => setModalServiceId(s.id)}
                className="cursor-pointer rounded-xl border border-[#dfe5e4] bg-white p-5 flex flex-col justify-between gap-4 hover:border-[#ae623c] hover:shadow-md transition-all group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3.5">
                    <span className="w-10 h-10 rounded-lg bg-[#f1f5f0] border border-[#e2e9e1] grid place-items-center text-[#17323f] group-hover:bg-[#173747] group-hover:text-white group-hover:border-[#173747] transition-colors">
                      <ServiceIcon name={s.icon} />
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#f5f7f3] text-[10px] font-semibold text-[#5e706b]">
                      {catName}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#17323f] mb-1.5 group-hover:text-[#ae623c] transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-xs text-[#63727a] leading-relaxed line-clamp-2">
                    {s.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#eef2ef] flex items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1 text-[#63727a] font-medium">
                    <Clock size={12} className="text-[#ae623c]" />
                    {meta?.timeline || "Custom scope"}
                  </span>
                  <span className="font-bold text-[#17323f] group-hover:text-[#ae623c] inline-flex items-center gap-1">
                    View details <ArrowUpRight size={14} />
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Bottom Scope Note */}
      <div className="scope-note">
        <div>
          <p className="eyebrow">START WITH THE CHALLENGE</p>
          <h3>Not sure which service you need?</h3>
          <p>
            Tell us about the outcome you want. We can help define the scope and
            choose the right combination of skills.
          </p>
        </div>
        <Link className="text-link" href="/contact">
          Ask our team <ArrowUpRight size={17} />
        </Link>
      </div>

      {/* Interactive Service Detail Modal */}
      <AnimatePresence>
        {modalService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalServiceId(null)}
            className="fixed inset-0 z-50 bg-[#17323f]/50 backdrop-blur-xs flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-white rounded-2xl border border-[#dfe5e4] shadow-2xl overflow-hidden"
            >
              <div className="p-6 sm:p-7 border-b border-[#eef2ef] flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <span className="w-11 h-11 rounded-xl bg-[#f1f5f0] border border-[#e2e9e1] grid place-items-center text-[#17323f]">
                    <ServiceIcon name={modalService.icon} />
                  </span>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#ae623c]">
                      {groups.find((g) => g.ids.includes(modalService.id))?.name}
                    </div>
                    <h3
                      id="service-modal-title"
                      className="text-xl sm:text-2xl font-bold text-[#17323f]"
                    >
                      {modalService.title}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setModalServiceId(null)}
                  aria-label="Close service details"
                  className="p-2 rounded-lg text-[#63727a] hover:text-[#17323f] hover:bg-[#f5f7f3]"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 sm:p-7 space-y-5 max-h-[70vh] overflow-y-auto">
                <p className="text-sm text-[#63727a] leading-relaxed">
                  {modalService.description}
                </p>

                {serviceMeta[modalService.id] && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="rounded-xl bg-[#f7f9f7] border border-[#e6ece7] p-3.5">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#ae623c] mb-1">
                        Timeline
                      </div>
                      <div className="text-xs font-semibold text-[#17323f]">
                        {serviceMeta[modalService.id].timeline}
                      </div>
                    </div>
                    <div className="sm:col-span-2 rounded-xl bg-[#f7f9f7] border border-[#e6ece7] p-3.5">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#ae623c] mb-1">
                        Ideal For
                      </div>
                      <div className="text-xs text-[#17323f]">
                        {serviceMeta[modalService.id].idealFor}
                      </div>
                    </div>
                  </div>
                )}

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#63727a] mb-3">
                    What&apos;s Included
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {modalService.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2 text-sm text-[#17323f]"
                      >
                        <Check
                          size={16}
                          className="text-[#ae623c] shrink-0 mt-0.5"
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {serviceMeta[modalService.id] && (
                  <div className="rounded-xl border border-[#dfe5e4] p-4 bg-[#fafbfa]">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#17323f] mb-1">
                      Business Outcome
                    </div>
                    <p className="text-xs text-[#63727a]">
                      {serviceMeta[modalService.id].outcome}
                    </p>
                  </div>
                )}
              </div>

              <div className="px-6 py-4 bg-[#f7f9f7] border-t border-[#eef2ef] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={modalIndex <= 0}
                    onClick={() =>
                      setModalServiceId(filtered[modalIndex - 1]?.id || null)
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#dfe5e4] bg-white text-xs font-semibold text-[#17323f] disabled:opacity-40"
                  >
                    <ChevronLeft size={14} /> Prev
                  </button>
                  <button
                    type="button"
                    disabled={
                      modalIndex === -1 || modalIndex >= filtered.length - 1
                    }
                    onClick={() =>
                      setModalServiceId(filtered[modalIndex + 1]?.id || null)
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#dfe5e4] bg-white text-xs font-semibold text-[#17323f] disabled:opacity-40"
                  >
                    Next <ChevronRight size={14} />
                  </button>
                </div>
                <Link
                  href={`/contact?service=${modalService.id}`}
                  onClick={() => setModalServiceId(null)}
                  className="button"
                >
                  Request scope <ArrowUpRight size={16} />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
