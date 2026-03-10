"use client";

import React, { useEffect, useState } from "react";
import { BentoGrid, BentoGridItem } from "@/components/bento-grid";
import { ProjectCard } from "@/components/project-card";
import { Cpu, Terminal, Sparkles, Activity, Layers, Bell, RefreshCcw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { getProjectsData, type ProjectData } from "@/lib/github";

export default function Home() {
  const [projects, setProjects] = useState<ProjectData[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<string>("");

  const fetchData = async () => {
    setLoading(true);
    const data = await getProjectsData();
    setProjects(data);
    setLastUpdated(new Date().toLocaleTimeString());
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <main className="min-h-screen text-white relative">
      {/* Scene orbs — these are the colored light sources that glassmorphism cards blur over */}
      <div className="glass-orb glass-orb-1" />
      <div className="glass-orb glass-orb-2" />
      <div className="glass-orb glass-orb-3" />

      {/* Dot grid overlay */}
      <div className="fixed inset-0 dot-grid opacity-40 pointer-events-none z-0" />

      {/* Page content wrapper — sits above the orbs */}
      <div className="relative z-10 p-8">

        {/* Header section with "Vibe Coding" Aesthetic */}
        <header className="max-w-7xl mx-auto mb-16 relative z-10">
          <div className="flex justify-between items-center mb-12">
            <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.location.reload()}>
              <div className="w-10 h-10 rounded-2xl bg-blue-600 flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.4)] group-hover:scale-110 transition-transform">
                <Cpu className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight">Urpe AI <span className="text-blue-500">Lab</span></h1>
                <p className="text-xs font-mono text-muted-foreground">VERSION: 2.026.03-ALPHA</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={fetchData}
                className={cn(
                  "p-2.5 rounded-2xl glass-dark border border-white/10 text-muted-foreground hover:text-white transition-all active:scale-95",
                  loading && "animate-spin"
                )}
              >
                <RefreshCcw className="w-4 h-4" />
              </button>
              <button className="p-2.5 rounded-2xl glass-dark border border-white/10 text-muted-foreground hover:text-white transition-all relative group">
                <Bell className="w-4 h-4" />
                <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
                <div className="absolute -bottom-10 right-0 opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 backdrop-blur-md px-2 py-1 rounded text-[10px] whitespace-nowrap z-50 border border-white/10">
                  No notifications
                </div>
              </button>
              <div className="h-10 w-10 rounded-full glass-dark border border-white/10 p-1 flex items-center justify-center cursor-pointer hover:border-blue-500/50 transition-colors">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-blue-500 to-purple-600 shadow-inner" />
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="inline-flex items-center gap-3 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-mono mb-6"
              >
                <div className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </div>
                SYSTEM_STATUS_ONLINE: OK_{loading ? 'REFRESHING' : 'READY'}
              </motion.div>
              <h2 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight leading-[1.05]">
                Dashboard de <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Proyectos MVP</span>
              </h2>
              <p className="text-muted-foreground text-base max-w-xl leading-relaxed font-light">
                Monitoreo en tiempo real de experimentos de IA vía GitHub API. Sincronizado dinámicamente: <span className="text-blue-400/80 font-mono text-sm">{lastUpdated || 'Loading...'}</span>
              </p>
            </div>

            <div className="flex gap-6">
              <div className="p-6 rounded-[2rem] glass-dark border border-white/5 min-w-[140px] spatial-shadow">
                <p className="text-[10px] font-mono text-muted-foreground uppercase mb-2 tracking-widest">Active Repos</p>
                <motion.p
                  key={projects.length}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-3xl font-bold"
                >
                  {loading ? '...' : projects.length}
                </motion.p>
              </div>
              <div className="p-6 rounded-[2rem] glass-dark border border-white/5 min-w-[140px] spatial-shadow">
                <p className="text-[10px] font-mono text-muted-foreground uppercase mb-2 tracking-widest">Health Score</p>
                <div className="flex items-center gap-3">
                  <p className="text-3xl font-bold">98%</p>
                  <Activity className="w-5 h-5 text-blue-400 animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Grid Content */}
        <section className="relative z-10 max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[16rem]"
              >
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="rounded-[2.5rem] glass-dark border border-white/5 animate-pulse flex items-center justify-center">
                    <Terminal className="w-6 h-6 text-white/10" />
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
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
                      span={
                        idx === 0 ? "md:col-span-2 md:row-span-2" :
                          (idx === 3 && projects.length === 4) ? "md:col-span-2 md:row-span-1" :
                            "md:col-span-1 md:row-span-1"
                      }
                    />
                  ))}
                </BentoGrid>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Footer Visual Accent */}
        <footer className="max-w-7xl mx-auto mt-24 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-muted-foreground">
          <div className="flex items-center gap-6">
            <p className="text-[10px] font-mono tracking-widest uppercase">© 2026 URPE AI LAB — SYSTEM SECURE</p>
            <div className="flex gap-4">
              {['DOCS', 'API', 'SYSTEM'].map(item => (
                <button key={item} className="text-[9px] font-mono hover:text-blue-400 transition-colors">{item}</button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
            <p className="text-[10px] font-mono tracking-widest uppercase">STATUS: FULL ENCRYPTION_ACTIVE</p>
          </div>
        </footer>
      </div>
    </main>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
