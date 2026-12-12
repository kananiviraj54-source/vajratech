"use client";

import { useState, useMemo, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ArrowUpRight,
  Check,
  AlertCircle,
  Sparkles,
  X,
  Factory,
  ShoppingBag,
  HeartPulse,
  Landmark,
  GraduationCap,
  Truck,
  Building2,
  Utensils,
  BriefcaseBusiness,
  Zap,
  Clapperboard,
  Rocket,
  Package,
  HandHeart,
  Sprout,
  Car,
  RadioTower,
  Plane,
} from "lucide-react";
import { industryProfiles, industryCategories } from "@/data/industryProfiles";
import { services } from "@/data/company";

const icons = {
  Factory,
  ShoppingBag,
  HeartPulse,
  Landmark,
  GraduationCap,
  Truck,
  Building2,
  Utensils,
  BriefcaseBusiness,
  Zap,
  Clapperboard,
  Rocket,
  Package,
  HandHeart,
  Sprout,
  Car,
  RadioTower,
  Plane,
};

export default function IndustryExplorer() {
  const [category, setCategory] = useState("All industries");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(industryProfiles[0].id);
  const blueprintRef = useRef(null);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return industryProfiles.filter(
      (ind) =>
        (category === "All industries" || ind.category === category) &&
        (!q ||
          `${ind.name} ${ind.description} ${ind.challenge} ${ind.features.join(" ")}`
            .toLowerCase()
            .includes(q)),
    );
  }, [category, query]);

  const activeIndustry =
    filtered.find((ind) => ind.id === selectedId) || filtered[0] || null;
  const ActiveIcon = activeIndustry ? icons[activeIndustry.icon] : Factory;

  const handleSelectIndustry = (id) => {
    setSelectedId(id);
    if (blueprintRef.current && window.innerWidth < 1024) {
      blueprintRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  const resetFilters = () => {
    setCategory("All industries");
    setQuery("");
  };

  return (
    <div className="space-y-8">
      {/* Header + Search */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="eyebrow">FIND YOUR INDUSTRY</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#17323f]">
            Select a sector to explore its blueprint.
          </h2>
          <p className="text-sm text-[#63727a] mt-1.5 max-w-xl">
            Click any industry tile below to inspect the core operational
            challenge, what we build, and the recommended services.
          </p>
        </div>

        <label className="industry-search">
          <Search size={18} />
          <span className="sr-only">Search industries</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search manufacturing, retail, AI..."
          />
        </label>
      </div>

      {/* Category Filter Pills + Count */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="industry-filters !my-0"
          role="group"
          aria-label="Filter industries by category"
        >
          {industryCategories.map((item) => {
            const count =
              item === "All industries"
                ? industryProfiles.length
                : industryProfiles.filter((i) => i.category === item).length;
            return (
              <button
                type="button"
                key={item}
                aria-pressed={item === category}
                onClick={() => setCategory(item)}
              >
                <span>{item}</span>
                <span className="service-filter-count">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 text-xs text-[#63727a]">
          <span role="status" aria-live="polite">
            <strong className="text-[#17323f]">{filtered.length}</strong>{" "}
            {filtered.length === 1 ? "industry" : "industries"}
          </span>
          {(query || category !== "All industries") && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 font-semibold text-[#ae623c] hover:underline"
            >
              Reset <X size={13} />
            </button>
          )}
        </div>
      </div>

      {/* Empty State */}
      {filtered.length === 0 && (
        <div className="industry-empty">
          <Search size={28} />
          <h3>No matching industries</h3>
          <p>
            Try another keyword or explore all industries. We can also discuss a
            business that does not fit a category.
          </p>
          <button className="button" type="button" onClick={resetFilters}>
            Show all industries
          </button>
        </div>
      )}

      {/* Featured Blueprint Showcase for Selected Industry */}
      {activeIndustry && (
        <div ref={blueprintRef}>
          <AnimatePresence mode="wait">
            <motion.section
              key={activeIndustry.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              aria-label="Selected industry blueprint"
              className="rounded-2xl border border-[#dfe5e4] bg-white shadow-sm overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left Dark Hero Column */}
                <div className="lg:col-span-5 bg-[#173747] text-white p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <span className="w-12 h-12 rounded-xl bg-white/10 border border-white/15 grid place-items-center text-white">
                        <ActiveIcon size={24} strokeWidth={1.6} />
                      </span>
                      <span className="px-3 py-1 rounded-full bg-white/10 text-[11px] font-semibold text-[#e5a988]">
                        {activeIndustry.category}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                      {activeIndustry.name}
                    </h3>
                    <p className="text-sm text-white/80 leading-relaxed">
                      {activeIndustry.description}
                    </p>
                  </div>

                  <div className="rounded-xl bg-white/8 border border-white/12 p-4">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#e5a988] mb-1.5">
                      <AlertCircle size={13} />
                      The Core Challenge
                    </div>
                    <p className="text-xs text-white/85 leading-relaxed">
                      {activeIndustry.challenge}
                    </p>
                  </div>
                </div>

                {/* Right Capabilities & Expertise Column */}
                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6 bg-white">
                  <div className="space-y-6">
                    <div>
                      <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#ae623c] mb-3">
                        <Sparkles size={13} />
                        What We Can Build
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {activeIndustry.features.map((feature) => (
                          <div
                            key={feature}
                            className="rounded-xl bg-[#f7f9f7] border border-[#e6ece7] p-3.5 flex items-start gap-2"
                          >
                            <Check
                              size={15}
                              className="text-[#ae623c] shrink-0 mt-0.5"
                            />
                            <span className="text-xs font-semibold text-[#17323f] leading-snug">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#63727a] mb-3">
                        Recommended Expertise
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {activeIndustry.serviceIds.map((id) => {
                          const service = services.find((s) => s.id === id);
                          if (!service) return null;
                          return (
                            <Link
                              key={id}
                              href={`/services#${id}`}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#dfe5e4] bg-[#fafbfa] hover:border-[#ae623c] hover:text-[#ae623c] text-xs font-semibold text-[#17323f] transition-colors"
                            >
                              <span>{service.title}</span>
                              <ArrowUpRight size={13} />
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="pt-5 border-t border-[#eef2ef] flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs text-[#63727a]">
                      Tailored workflows for{" "}
                      <strong className="text-[#17323f]">
                        {activeIndustry.name}
                      </strong>
                    </span>
                    <Link
                      href={`/contact?industry=${activeIndustry.id}`}
                      className="button"
                    >
                      Discuss your project <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.section>
          </AnimatePresence>
        </div>
      )}

      {/* Compact Interactive 3-Column Sector Tile Matrix */}
      {filtered.length > 0 && (
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#63727a] mb-3">
            All Matching Sectors ({filtered.length}) — Click to switch blueprint
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filtered.map((ind) => {
              const Icon = icons[ind.icon];
              const isSelected = activeIndustry?.id === ind.id;
              return (
                <button
                  key={ind.id}
                  id={ind.id}
                  type="button"
                  onClick={() => handleSelectIndustry(ind.id)}
                  aria-pressed={isSelected}
                  className={`text-left rounded-xl p-4 border transition-all flex items-start gap-3.5 group ${
                    isSelected
                      ? "bg-[#f5f7f3] border-[#173747] ring-1 ring-[#173747] shadow-xs"
                      : "bg-white border-[#dfe5e4] hover:border-[#ae623c]/70 hover:bg-[#fafbfa]"
                  }`}
                >
                  <span
                    className={`w-10 h-10 rounded-lg grid place-items-center shrink-0 transition-colors ${
                      isSelected
                        ? "bg-[#173747] text-white"
                        : "bg-[#f1f5f0] text-[#17323f] group-hover:bg-[#ae623c]/10 group-hover:text-[#ae623c]"
                    }`}
                  >
                    <Icon size={20} strokeWidth={1.6} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#17323f] truncate">
                        {ind.name}
                      </span>
                      {isSelected && (
                        <span className="w-2 h-2 rounded-full bg-[#ae623c] shrink-0" />
                      )}
                    </div>
                    <div className="text-[11px] text-[#63727a] truncate mt-0.5">
                      {ind.features.slice(0, 2).join(" · ")}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
