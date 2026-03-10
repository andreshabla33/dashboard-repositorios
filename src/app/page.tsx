"use client";

import React, { useEffect, useState } from "react";
import { BentoGrid } from "@/components/bento-grid";
import { ProjectCard } from "@/components/project-card";
import { Cpu, Bell, RefreshCcw, Activity, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { getProjectsData, type ProjectData } from "@/lib/github";

function cn(...inputs: (string | boolean | undefined | null)[]) {
  return inputs.filter(Boolean).join(" ");
}

export default function Home() {
  const [projects, setProjects] = useState<ProjectData[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<string>("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    const data = await getProjectsData();
    setProjects(data);
    setLastUpdated(new Date().toLocaleTimeString());
    setLoading(false);
  };

  useEffect(() => { fetchData(); }, []);

  /**
   * Responsive Bento span strategy (2026 best practices):
   *  - Mobile (1 col): all cards full width, stacked vertically
   *  - Tablet (2 col): first card spans both cols
   *  - Desktop (3 col): first spans 2/3, last wide
   *  - Wide (4 col): classic bento — hero 2×2, others 1×1, last 2×1
   */
  const getSpan = (idx: number, total: number) => {
    if (idx === 0) return "sm:col-span-2 lg:col-span-2 lg:row-span-2 xl:col-span-2 xl:row-span-2";
    if (idx === total - 1 && total === 4) return "sm:col-span-2 lg:col-span-1 xl:col-span-2";
    return "col-span-1";
  };

  return (
    <main className="min-h-screen text-white relative">
      {/* Glassmorphism scene layer — orbs live here */}
      <div className="glass-orb glass-orb-1" />
      <div className="glass-orb glass-orb-2" />
      <div className="glass-orb glass-orb-3" />
      <div className="fixed inset-0 dot-grid opacity-30 pointer-events-none z-0" />

      {/* Content wrapper */}
      <div className="relative z-10">

        {/* ─── HEADER ─────────────────────────── */}
        <header className="sticky top-0 z-50 glass-dark border-b border-white/[0.06]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-14 sm:h-16">

              {/* Logo */}
              <div
                className="flex items-center gap-2.5 cursor-pointer group"
                onClick={() => window.location.reload()}
              >
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-blue-600 flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.4)] group-hover:scale-105 transition-transform">
                  <Cpu className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-base sm:text-lg font-bold tracking-tight leading-none">
                    Urpe AI <span className="text-blue-400">Lab</span>
                  </h1>
                  <p className="text-[9px] sm:text-[10px] font-mono text-muted-foreground hidden sm:block">
                    v2.026.03-ALPHA
                  </p>
                </div>
              </div>

              {/* Desktop nav actions */}
              <div className="hidden sm:flex items-center gap-3">
                {/* System status pill */}
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[9px] font-mono">
                  <div className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-blue-500"></span>
                  </div>
                  {loading ? "REFRESHING" : "ONLINE"}
                </div>

                <button
                  onClick={fetchData}
                  aria-label="Refresh data"
                  className={cn(
                    "p-2 rounded-xl glass-dark border border-white/10 text-muted-foreground hover:text-white transition-all active:scale-90",
                    loading && "animate-spin"
                  )}
                >
                  <RefreshCcw className="w-4 h-4" />
                </button>

                <button
                  aria-label="Notifications"
                  className="p-2 rounded-xl glass-dark border border-white/10 text-muted-foreground hover:text-white transition-all relative"
                >
                  <Bell className="w-4 h-4" />
                  <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
                </button>

                {/* Avatar */}
                <div className="h-8 w-8 rounded-full glass-dark border border-white/10 p-0.5 cursor-pointer hover:border-blue-500/50 transition-colors">
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-blue-500 to-purple-600" />
                </div>
              </div>

              {/* Mobile: refresh + menu toggle */}
              <div className="flex sm:hidden items-center gap-2">
                <button
                  onClick={fetchData}
                  aria-label="Refresh"
                  className={cn(
                    "p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl glass-dark border border-white/10 text-muted-foreground",
                    loading && "animate-spin"
                  )}
                >
                  <RefreshCcw className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  aria-label="Menu"
                  className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl glass-dark border border-white/10 text-muted-foreground"
                >
                  {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile dropdown menu */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="sm:hidden overflow-hidden border-t border-white/[0.06]"
              >
                <div className="px-4 py-4 flex flex-col gap-3">
                  <div className="flex items-center gap-2 text-[10px] font-mono text-blue-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                    SYSTEM {loading ? "REFRESHING" : "ONLINE"} — {lastUpdated}
                  </div>
                  <div className="flex gap-3">
                    <button className="flex-1 py-2.5 text-[11px] font-mono glass-dark border border-white/10 rounded-xl text-muted-foreground hover:text-white">
                      DOCS
                    </button>
                    <button className="flex-1 py-2.5 text-[11px] font-mono glass-dark border border-white/10 rounded-xl text-muted-foreground hover:text-white">
                      API
                    </button>
                    <button className="flex-1 py-2.5 text-[11px] font-mono glass-dark border border-white/10 rounded-xl text-muted-foreground hover:text-white">
                      SYSTEM
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        {/* ─── HERO SECTION ───────────────────── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 lg:pt-16 pb-8 sm:pb-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-8">

            {/* Headline */}
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[9px] sm:text-[10px] font-mono mb-4 sm:mb-6"
              >
                <div className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-blue-500"></span>
                </div>
                SYSTEM_STATUS: {loading ? "REFRESHING" : "OK_READY"}
              </motion.div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-5 tracking-tight leading-[1.05]">
                Dashboard de{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                  Proyectos MVP
                </span>
              </h2>

              <p className="text-muted-foreground text-sm sm:text-base max-w-xl leading-relaxed font-light">
                Monitoreo en tiempo real de experimentos de IA vía GitHub API.{" "}
                <span className="text-blue-400/80 font-mono text-xs sm:text-sm">
                  {lastUpdated || "Cargando..."}
                </span>
              </p>
            </div>

            {/* KPI cards — horizontal scroll on mobile, row on larger */}
            <div className="flex gap-3 sm:gap-4 overflow-x-auto pb-2 sm:pb-0 snap-x snap-mandatory sm:snap-none -mx-4 px-4 sm:mx-0 sm:px-0 sm:overflow-x-visible">
              {[
                {
                  label: "Active Repos",
                  value: loading ? "..." : projects.length.toString(),
                  sub: "GitHub live",
                },
                {
                  label: "Health Score",
                  value: "98%",
                  sub: "all systems",
                  icon: <Activity className="w-4 h-4 text-blue-400 animate-pulse" />,
                },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="snap-start flex-shrink-0 p-4 sm:p-5 rounded-[1.5rem] sm:rounded-[2rem] glass-dark border border-white/5 min-w-[130px] sm:min-w-[140px] spatial-shadow"
                >
                  <p className="text-[9px] sm:text-[10px] font-mono text-muted-foreground uppercase mb-1 sm:mb-2 tracking-widest">
                    {kpi.label}
                  </p>
                  <div className="flex items-center gap-2">
                    <motion.p
                      key={kpi.value}
                      initial={{ scale: 0.85, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="text-2xl sm:text-3xl font-bold"
                    >
                      {kpi.value}
                    </motion.p>
                    {kpi.icon}
                  </div>
                  <p className="text-[9px] font-mono text-muted-foreground/60 mt-0.5">{kpi.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── BENTO GRID ─────────────────────── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div
                key="skeleton"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4"
              >
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className={cn(
                      "rounded-[1.8rem] sm:rounded-[2.2rem] glass-dark border border-white/5 animate-pulse",
                      "h-48 sm:h-56 lg:h-60",
                      i === 1 ? "sm:col-span-2 lg:col-span-2" : ""
                    )}
                  />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="grid"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <BentoGrid>
                  {projects.map((project, idx) => (
                    <ProjectCard
                      key={project.repo}
                      name={project.name}
                      description={project.description}
                      phase={project.phase}
                      status={project.status}
                      aiTech={project.aiTech}
                      repoLink={project.url}
                      contributors={project.contributors}
                      contributors_count={project.contributors_count}
                      pushed_at={project.pushed_at}
                      trend={project.trend}
                      span={getSpan(idx, projects.length)}
                    />
                  ))}
                </BentoGrid>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* ─── FOOTER ─────────────────────────── */}
        <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 border-t border-white/5">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-muted-foreground">
            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6">
              <p className="text-[10px] font-mono tracking-widest uppercase text-center sm:text-left">
                © 2026 URPE AI LAB — SYSTEM SECURE
              </p>
              <div className="flex gap-4">
                {["DOCS", "API", "SYSTEM"].map((item) => (
                  <button
                    key={item}
                    className="text-[9px] font-mono hover:text-blue-400 transition-colors py-1 min-h-[44px] sm:min-h-0 flex items-center"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_6px_rgba(59,130,246,0.8)]" />
              <p className="text-[9px] sm:text-[10px] font-mono tracking-widest uppercase">
                ENCRYPTION: ACTIVE
              </p>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
