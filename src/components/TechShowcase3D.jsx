"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  X,
  ArrowUpRight,
  Code2,
  Server,
  Smartphone,
  BrainCircuit,
  Database,
  Cloud,
  Figma,
  ShieldCheck,
  ShoppingBag,
  TrendingUp,
  Layers,
  Sparkles,
} from "lucide-react";
import { techGroups, stackRecipes } from "@/data/technologies";

const groupIcons = {
  frontend: { Icon: Code2, accent: "#ae623c", tint: "#fdf3ee" },
  backend: { Icon: Server, accent: "#173747", tint: "#eef4f7" },
  mobile: { Icon: Smartphone, accent: "#2b6cb0", tint: "#eff6ff" },
  ai: { Icon: BrainCircuit, accent: "#9b4dca", tint: "#f7effb" },
  data: { Icon: Database, accent: "#1f7a6e", tint: "#eef7f5" },
  cloud: { Icon: Cloud, accent: "#2563eb", tint: "#eff5ff" },
  design: { Icon: Figma, accent: "#d946ef", tint: "#fdf2fe" },
  testing: { Icon: ShieldCheck, accent: "#16a34a", tint: "#f0fdf4" },
  commerce: { Icon: ShoppingBag, accent: "#c2410c", tint: "#fff4ed" },
  growth: { Icon: TrendingUp, accent: "#ae623c", tint: "#fdf3ee" },
};

function IsometricCube3D({ Icon, accent, active }) {
  return (
    <div
      className="relative w-12 h-12 shrink-0 select-none"
      style={{ perspective: "420px" }}
    >
      {/* 3D Extruded Base Shadow */}
      <div
        className="absolute inset-0 rounded-xl transition-transform duration-300"
        style={{
          background: active ? "#0e222d" : "#cfd8d4",
          transform: "translate3d(4px, 5px, -8px)",
        }}
      />
      {/* 3D Mid Layer */}
      <div
        className="absolute inset-0 rounded-xl border transition-transform duration-300"
        style={{
          background: active ? "#1f495e" : "#e9efec",
          borderColor: active ? "#2d6079" : "#d5dfda",
          transform: "translate3d(2px, 2.5px, -4px)",
        }}
      />
      {/* 3D Top Face */}
      <div
        className="relative w-full h-full rounded-xl border flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        style={{
          background: active
            ? `linear-gradient(135deg, #173747 0%, #245269 100%)`
            : `linear-gradient(135deg, #ffffff 0%, #f4f7f5 100%)`,
          borderColor: active ? "#356f8c" : "#dfe5e4",
          color: active ? "#ffffff" : accent,
          boxShadow: active
            ? "inset 0 1px 0 rgba(255,255,255,0.22)"
            : "inset 0 1px 0 rgba(255,255,255,0.9)",
        }}
      >
        <Icon size={21} strokeWidth={1.8} />
        {/* Corner specular highlight */}
        <span
          className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full"
          style={{ background: active ? "#e5a988" : accent, opacity: 0.75 }}
        />
      </div>
    </div>
  );
}

export default function TechShowcase3D() {
  const [selectedId, setSelectedId] = useState(techGroups[0].id);
  const [query, setQuery] = useState("");
  const [recipeIdx, setRecipeIdx] = useState(0);

  const q = query.trim().toLowerCase();

  const searchMatches = useMemo(() => {
    if (!q) return null;
    return techGroups
      .map((g) => ({
        ...g,
        tools: g.tools.filter((t) =>
          `${t} ${g.name} ${g.description}`.toLowerCase().includes(q),
        ),
      }))
      .filter((g) => g.tools.length > 0);
  }, [q]);

  const activeGroup =
    techGroups.find((g) => g.id === selectedId) || techGroups[0];
  const activeMeta = groupIcons[activeGroup.id] || groupIcons.frontend;
  const ActiveIcon = activeMeta.Icon;
  const activeRecipe = stackRecipes[recipeIdx];

  return (
    <section
      id="technologies"
      className="py-16 sm:py-20 border-t border-[#dfe5e4] bg-gradient-to-b from-[#f8faf8] to-white"
    >
      <div className="container space-y-8">
        {/* Section Header + Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <p className="eyebrow">TECHNOLOGIES WE WORK WITH</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#17323f]">
              Modern tools, chosen around your problem.
            </h2>
            <p className="text-sm text-[#63727a] mt-2 max-w-2xl">
              Explore our engineering, local AI, cloud, and growth stack. Select
              any 3D capability block below to inspect the tools we combine in
              production.
            </p>
          </div>

          <label className="industry-search">
            <Search size={18} />
            <span className="sr-only">Search technologies</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search React, Ollama, AWS..."
            />
          </label>
        </div>

        {/* If Searching: Show Instant Filtered Results */}
        {searchMatches ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-[#63727a]">
              <span>
                Found{" "}
                <strong className="text-[#17323f]">
                  {searchMatches.reduce((acc, g) => acc + g.tools.length, 0)}
                </strong>{" "}
                matching technologies across{" "}
                <strong className="text-[#17323f]">{searchMatches.length}</strong>{" "}
                categories
              </span>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="inline-flex items-center gap-1 font-semibold text-[#ae623c] hover:underline"
              >
                Clear search <X size={13} />
              </button>
            </div>

            {searchMatches.length === 0 ? (
              <div className="industry-empty">
                <h3>No matching technologies</h3>
                <p>Try a different keyword or clear the search.</p>
                <button
                  type="button"
                  className="button"
                  onClick={() => setQuery("")}
                >
                  Show all technologies
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {searchMatches.map((g) => {
                  const meta = groupIcons[g.id] || groupIcons.frontend;
                  return (
                    <div
                      key={g.id}
                      className="rounded-2xl border border-[#dfe5e4] bg-white p-5 shadow-xs space-y-3"
                    >
                      <div className="flex items-center gap-3">
                        <IsometricCube3D
                          Icon={meta.Icon}
                          accent={meta.accent}
                          active={false}
                        />
                        <div>
                          <h3 className="text-base font-bold text-[#17323f]">
                            {g.name}
                          </h3>
                          <p className="text-xs text-[#63727a]">
                            {g.description}
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {g.tools.map((tool) => (
                          <span
                            key={tool}
                            className="px-3 py-1.5 rounded-lg bg-[#f6f8f7] border border-[#dce4df] shadow-[0_2px_0_#dce4df] text-xs font-semibold text-[#17323f]"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          <>
            {/* 3D Symbol Category Selector Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
              {techGroups.map((g) => {
                const meta = groupIcons[g.id] || groupIcons.frontend;
                const isSelected = g.id === activeGroup.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedId(g.id)}
                    className={`group text-left rounded-2xl p-3.5 border transition-all flex items-center gap-3 ${
                      isSelected
                        ? "bg-[#173747] text-white border-[#173747] shadow-md -translate-y-0.5"
                        : "bg-white text-[#17323f] border-[#dfe5e4] hover:border-[#ae623c]/70 hover:shadow-sm"
                    }`}
                  >
                    <IsometricCube3D
                      Icon={meta.Icon}
                      accent={meta.accent}
                      active={isSelected}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold leading-snug truncate">
                        {g.name}
                      </div>
                      <div
                        className={`text-[10px] font-semibold mt-0.5 ${
                          isSelected ? "text-[#e5a988]" : "text-[#63727a]"
                        }`}
                      >
                        {g.tools.length} tools
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Interactive 3D Stage for Selected Category */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeGroup.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="rounded-2xl border border-[#dfe5e4] bg-white shadow-sm overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Left 3D Visual Emblem Column */}
                  <div className="lg:col-span-4 bg-[#173747] text-white p-6 sm:p-8 flex flex-col justify-between gap-6 relative overflow-hidden">
                    {/* Subtle 3D geometric grid accent */}
                    <div
                      className="absolute -right-10 -bottom-10 w-44 h-44 rounded-3xl border border-white/10 rotate-12 pointer-events-none"
                      style={{
                        background:
                          "radial-gradient(circle at center, rgba(229,169,136,0.18), transparent 70%)",
                      }}
                    />

                    <div>
                      <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#e5a988] mb-5">
                        <Layers size={13} />
                        <span>Active Capability Layer</span>
                      </div>

                      {/* Large 3D Isometric Emblem */}
                      <div
                        className="relative w-20 h-20 mb-5"
                        style={{ perspective: "600px" }}
                      >
                        <div
                          className="absolute inset-0 rounded-2xl bg-[#0c1e28]"
                          style={{ transform: "translate3d(7px, 8px, -12px)" }}
                        />
                        <div
                          className="absolute inset-0 rounded-2xl bg-[#224c61] border border-white/15"
                          style={{ transform: "translate3d(3.5px, 4px, -6px)" }}
                        />
                        <div className="relative w-full h-full rounded-2xl bg-gradient-to-br from-[#2a5d76] to-[#173747] border border-white/25 flex items-center justify-center shadow-lg">
                          <ActiveIcon size={34} strokeWidth={1.6} />
                        </div>
                      </div>

                      <h3 className="text-2xl font-bold text-white mb-2">
                        {activeGroup.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                        {activeGroup.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-white/12 flex items-center justify-between text-xs">
                      <span className="text-white/70">
                        {activeGroup.tools.length} production tools
                      </span>
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-1 font-bold text-[#e5a988] hover:text-white transition-colors"
                      >
                        Plan a stack <ArrowUpRight size={14} />
                      </Link>
                    </div>
                  </div>

                  {/* Right 3D-Beveled Tools Wall + Sample Stack Recipes */}
                  <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between gap-7">
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#63727a] mb-3.5">
                        Core Tools &amp; Frameworks
                      </div>
                      <div className="flex flex-wrap gap-2.5">
                        {activeGroup.tools.map((tool, i) => (
                          <motion.span
                            key={tool}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.14, delay: i * 0.015 }}
                            className="px-3.5 py-2 rounded-xl bg-[#f7f9f7] border border-[#dce4df] shadow-[0_3px_0_#dce4df] hover:shadow-[0_1px_0_#ae623c] hover:translate-y-[2px] hover:border-[#ae623c]/60 text-xs font-bold text-[#17323f] transition-all cursor-default select-none"
                          >
                            {tool}
                          </motion.span>
                        ))}
                      </div>
                    </div>

                    {/* Interactive Stack Recipes Bar */}
                    <div className="rounded-xl bg-[#f7f9f7] border border-[#e6ece7] p-4 sm:p-5 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#ae623c]">
                          <Sparkles size={13} />
                          <span>Example Combined Stacks</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {stackRecipes.map((r, idx) => (
                            <button
                              key={r.name}
                              type="button"
                              onClick={() => setRecipeIdx(idx)}
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                                idx === recipeIdx
                                  ? "bg-[#173747] text-white"
                                  : "bg-white text-[#63727a] border border-[#dfe5e4] hover:text-[#17323f]"
                              }`}
                            >
                              {r.name}
                            </button>
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-[#63727a] leading-relaxed">
                        {activeRecipe.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {activeRecipe.tools.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 rounded-md bg-white border border-[#dfe5e4] text-[11px] font-semibold text-[#17323f]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </>
        )}
      </div>
    </section>
  );
}
