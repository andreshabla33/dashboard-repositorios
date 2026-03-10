"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Users, Activity, Cpu } from "lucide-react";
import { cn } from "@/lib/utils";

interface Contributor {
    login: string;
    avatar_url: string;
}

interface ProjectProps {
    name: string;
    description: string;
    phase: "Idea" | "Dev" | "MVP" | "Testing" | "Live";
    status: "Active" | "Paused" | "Success" | "Stalled";
    aiTech: string;
    repoLink: string;
    contributors: Contributor[];
    contributors_count: number;
    trend: number[];
    pushed_at: string;
    className?: string;
    span?: string;
}

const PHASES = ["Idea", "Dev", "MVP", "Testing", "Live"];

const PhaseProgressBar = ({ currentPhase }: { currentPhase: string }) => {
    const currentIndex = PHASES.indexOf(currentPhase);
    return (
        <div className="flex gap-1 w-full mt-3 sm:mt-4">
            {PHASES.map((phase, idx) => (
                <div key={phase} className="flex-1 group/phase relative">
                    <div
                        className={cn(
                            "h-1 sm:h-1.5 rounded-full transition-all duration-1000",
                            idx <= currentIndex
                                ? "bg-gradient-to-r from-blue-500 to-purple-500 shadow-[0_0_8px_rgba(59,130,246,0.3)]"
                                : "bg-white/[0.05]"
                        )}
                    />
                    {/* Tooltip only on md+ */}
                    <div className="hidden md:block absolute -bottom-6 left-0 opacity-0 group-hover/phase:opacity-100 transition-opacity bg-black/80 backdrop-blur-md px-2 py-1 rounded text-[8px] whitespace-nowrap z-50 border border-white/10">
                        {phase}
                    </div>
                </div>
            ))}
        </div>
    );
};

const TypewriterText = ({ text }: { text: string }) => {
    const [displayedText, setDisplayedText] = useState("");

    useEffect(() => {
        let i = 0;
        setDisplayedText("");
        const interval = setInterval(() => {
            setDisplayedText(text.slice(0, i));
            i++;
            if (i > text.length) clearInterval(interval);
        }, 20);
        return () => clearInterval(interval);
    }, [text]);

    return (
        <span className="text-[11px] sm:text-xs text-muted-foreground leading-relaxed block line-clamp-3 sm:line-clamp-2">
            {displayedText}
        </span>
    );
};

const PredictiveStatus = ({ trend }: { trend: number[] }) => (
    <div className="flex items-center gap-1.5">
        <div className="h-5 w-10 sm:h-6 sm:w-12 flex items-end gap-[1.5px]">
            {trend.map((val, idx) => (
                <motion.div
                    key={idx}
                    initial={{ height: 0 }}
                    animate={{ height: `${(val / 10) * 100}%` }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                    className={cn(
                        "w-[3px] rounded-t-[1px]",
                        val > 7 ? "bg-blue-400" : val > 4 ? "bg-blue-500/60" : "bg-white/10"
                    )}
                />
            ))}
        </div>
        <Activity className="w-3 h-3 text-muted-foreground opacity-30" />
    </div>
);

const timeSince = (date: string): string => {
    const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
    if (seconds < 60) return `${seconds}s`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h`;
    const days = Math.floor(hours / 24);
    if (days < 30) return `${days}d`;
    return `${Math.floor(days / 30)}mo`;
};

export const ProjectCard = ({
    name,
    description,
    phase,
    status,
    aiTech,
    repoLink,
    contributors,
    contributors_count,
    pushed_at,
    trend,
    className,
    span = "col-span-1",
}: ProjectProps) => {
    const [isHovered, setIsHovered] = useState(false);

    const statusColor = {
        Active: "bg-blue-500/10 text-blue-400 border-blue-500/20",
        Stalled: "bg-red-500/10 text-red-400 border-red-500/20",
        Paused: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
        Success: "bg-green-500/10 text-green-400 border-green-500/20",
    }[status] ?? "bg-white/5 text-muted-foreground border-white/10";

    const dotColor = {
        Active: "bg-blue-400 pulse-soft shadow-[0_0_8px_rgba(96,165,250,0.7)]",
        Stalled: "bg-red-400 shadow-[0_0_8px_rgba(248,113,113,0.7)]",
        Paused: "bg-yellow-400",
        Success: "bg-green-400",
    }[status] ?? "bg-muted-foreground";

    return (
        <motion.div
            layout
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
            className={cn(
                "relative row-span-1 border rounded-[1.8rem] sm:rounded-[2.2rem] glass-dark",
                "p-4 sm:p-5 lg:p-7",
                "flex flex-col justify-between group cursor-pointer",
                "transition-colors spatial-shadow",
                span,
                className
            )}
            onClick={() => window.open(repoLink, "_blank")}
        >
            {/* Dynamic glow on hover */}
            <motion.div
                animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0.8 }}
                transition={{ duration: 0.4 }}
                className="absolute -top-16 -right-16 w-56 sm:w-64 h-56 sm:h-64 bg-blue-500/10 blur-[70px] rounded-full pointer-events-none"
            />

            {/* Top row: status + ai badge */}
            <div className="flex flex-col flex-grow z-10">
                <div className="flex justify-between items-start gap-2 flex-wrap">
                    <div className={cn(
                        "px-2.5 py-1 rounded-full text-[9px] sm:text-[10px] font-mono flex items-center gap-1.5 border shrink-0",
                        statusColor
                    )}>
                        <div className={cn("w-1.5 h-1.5 rounded-full", dotColor)} />
                        {status}
                        <PredictiveStatus trend={trend} />
                    </div>

                    <div className="bg-white/5 border border-white/10 px-2 py-1 rounded-xl text-[9px] sm:text-[10px] text-muted-foreground font-mono flex items-center gap-1 shrink-0">
                        <Cpu className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-blue-400/70 shrink-0" />
                        <span className="truncate max-w-[80px] sm:max-w-none">{aiTech}</span>
                    </div>
                </div>

                {/* Project name */}
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold bg-gradient-to-br from-white via-white to-white/60 bg-clip-text text-transparent mt-3 sm:mt-5 mb-1 sm:mb-2 group-hover:translate-x-0.5 transition-transform leading-tight">
                    {name}
                </h3>

                <TypewriterText text={description} />
                <PhaseProgressBar currentPhase={phase} />
            </div>

            {/* Bottom row: contributors + github */}
            <div className="mt-4 sm:mt-6 flex items-center justify-between z-10 gap-2">
                <div className="flex items-center gap-2">
                    {/* Avatar stack */}
                    <div className="flex -space-x-2">
                        {contributors?.slice(0, 3).map((c, i) => (
                            <div
                                key={i}
                                title={c.login}
                                className="w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 border-[#0a0a0a] bg-zinc-900 overflow-hidden"
                            >
                                {c.avatar_url ? (
                                    <img src={c.avatar_url} alt={c.login} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center">
                                        <Users className="w-3 h-3 text-white/30" />
                                    </div>
                                )}
                            </div>
                        ))}
                        {/* Fallback placeholder when no contributors */}
                        {(!contributors || contributors.length === 0) && (
                            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 border-[#0a0a0a] bg-zinc-900 flex items-center justify-center">
                                <Users className="w-3 h-3 text-white/30" />
                            </div>
                        )}
                    </div>

                    {/* Push info */}
                    <div className="flex flex-col min-w-0">
                        <span className="text-[9px] sm:text-[10px] text-white/70 font-mono truncate">
                            {contributors_count > 0 ? `+${Math.max(0, contributors_count - 3)} more` : "1 contrib."}
                        </span>
                        <AnimatePresence mode="wait">
                            {isHovered ? (
                                <motion.span
                                    key="hover"
                                    initial={{ opacity: 0, y: 3 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 3 }}
                                    className={cn(
                                        "text-[9px] font-mono",
                                        status === "Stalled" ? "text-red-400" : "text-blue-400"
                                    )}
                                >
                                    Push: {timeSince(pushed_at)}
                                </motion.span>
                            ) : (
                                <motion.span
                                    key="idle"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="text-[9px] text-muted-foreground font-mono"
                                >
                                    {status}
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* GitHub button — touch-friendly 44px min */}
                <button
                    className="p-2.5 sm:p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-2xl bg-white/5 border border-white/10 hover:bg-blue-500/20 hover:border-blue-500/30 active:scale-90 transition-all"
                    aria-label={`Abrir ${name} en GitHub`}
                    onClick={(e) => {
                        e.stopPropagation();
                        window.open(repoLink, "_blank");
                    }}
                >
                    <Github className="w-4 h-4 text-muted-foreground group-hover:text-white transition" />
                </button>
            </div>

            {/* Scan line — only on desktop hover */}
            <motion.div
                animate={{ top: isHovered ? ["-10%", "110%"] : "-10%" }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                className={cn(
                    "absolute left-0 right-0 h-[1px] sm:h-[2px] bg-gradient-to-r from-transparent to-transparent pointer-events-none",
                    status === "Stalled" ? "via-red-500/15" : "via-blue-500/15"
                )}
            />
        </motion.div>
    );
};
