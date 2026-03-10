"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Users, Activity, ExternalLink, Cpu, Terminal } from "lucide-react";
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

const PhaseProgressBar = ({ currentPhase }: { currentPhase: string }) => {
    const phases = ["Idea", "Dev", "MVP", "Testing", "Live"];
    const currentIndex = phases.indexOf(currentPhase);

    return (
        <div className="flex gap-1 w-full mt-4">
            {phases.map((phase, idx) => (
                <div key={phase} className="flex-1 group/phase relative">
                    <div
                        className={cn(
                            "h-1.5 rounded-full transition-all duration-1000",
                            idx <= currentIndex ? "bg-gradient-to-r from-blue-500 to-purple-500 shadow-[0_0_10px_rgba(59,130,246,0.3)]" : "bg-white/[0.05]"
                        )}
                    />
                    <div className="absolute -bottom-6 left-0 opacity-0 group-hover/phase:opacity-100 transition-opacity bg-black/80 backdrop-blur-md px-2 py-1 rounded text-[8px] whitespace-nowrap z-50 border border-white/10">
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
        const interval = setInterval(() => {
            setDisplayedText(text.slice(0, i));
            i++;
            if (i > text.length) clearInterval(interval);
        }, 30);
        return () => clearInterval(interval);
    }, [text]);

    return <span className="text-xs text-muted-foreground leading-relaxed h-12 block">{displayedText}</span>;
};

const PredictiveStatus = ({ trend }: { trend: number[] }) => {
    return (
        <div className="flex items-center gap-2">
            <div className="h-6 w-12 flex items-end gap-[1.5px]">
                {trend.map((val, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ height: 0 }}
                        animate={{ height: `${(val / 10) * 100}%` }}
                        transition={{ duration: 0.5, delay: idx * 0.1 }}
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
    span = "md:col-span-1"
}: ProjectProps) => {
    const [isHovered, setIsHovered] = useState(false);

    const timeSince = (date: string) => {
        const seconds = Math.floor((new Date().getTime() - new Date(date).getTime()) / 1000);
        let interval = seconds / 31536000;
        if (interval > 1) return Math.floor(interval) + "y";
        interval = seconds / 2592000;
        if (interval > 1) return Math.floor(interval) + "mo";
        interval = seconds / 86400;
        if (interval > 1) return Math.floor(interval) + "d";
        interval = seconds / 3600;
        if (interval > 1) return Math.floor(interval) + "h";
        interval = seconds / 60;
        if (interval > 1) return Math.floor(interval) + "m";
        return Math.floor(seconds) + "s";
    };

    return (
        <motion.div
            layout
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
            className={cn(
                "relative row-span-1 border rounded-[2.5rem] glass-dark p-7 flex flex-col justify-between group cursor-pointer transition-colors spatial-shadow",
                span,
                className
            )}
            onClick={() => window.open(repoLink, '_blank')}
        >
            {/* Dynamic Background Highlight */}
            <motion.div
                animate={{
                    opacity: isHovered ? 1 : 0,
                    scale: isHovered ? 1 : 0.8
                }}
                className="absolute -top-20 -right-20 w-64 h-64 bg-blue-500/10 blur-[80px] rounded-full pointer-events-none"
            />

            <div className="flex flex-col flex-grow z-10">
                <div className="flex justify-between items-start">
                    <motion.div
                        className={cn(
                            "px-3 py-1.5 rounded-full text-[9px] font-mono flex items-center gap-2",
                            status === "Active" ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" :
                                status === "Stalled" ? "bg-red-500/10 text-red-400 border border-red-500/20" :
                                    "bg-white/5 text-muted-foreground border border-white/10"
                        )}
                    >
                        <div className={cn(
                            "w-1.5 h-1.5 rounded-full",
                            status === "Active" ? "bg-blue-400 pulse-soft shadow-[0_0_8px_rgba(96,165,250,0.6)]" :
                                status === "Stalled" ? "bg-red-400 shadow-[0_0_8px_rgba(248,113,113,0.6)]" :
                                    "bg-muted-foreground"
                        )} />
                        {status}
                        <PredictiveStatus trend={trend} />
                    </motion.div>

                    <div className="bg-white/5 border border-white/10 px-2 py-1 rounded-xl text-[10px] text-muted-foreground font-mono flex items-center gap-1.5">
                        <Cpu className="w-3 h-3 text-blue-400/70" />
                        {aiTech}
                    </div>
                </div>

                <h3 className="text-2xl font-bold bg-gradient-to-br from-white via-white to-white/60 bg-clip-text text-transparent mt-5 mb-3 group-hover:translate-x-1 transition-transform">
                    {name}
                </h3>

                <TypewriterText text={description} />

                <PhaseProgressBar currentPhase={phase} />
            </div>

            <div className="mt-8 flex items-center justify-between z-10">
                <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                        {contributors?.slice(0, 3).map((c, i) => (
                            <div key={i} className="w-7 h-7 rounded-full border-2 border-[#0a0a0a] bg-zinc-900 flex items-center justify-center overflow-hidden group/avatar relative">
                                {c.avatar_url ? (
                                    <img src={c.avatar_url} alt={c.login} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full bg-gradient-to-br from-zinc-800 to-zinc-950 flex items-center justify-center">
                                        <Users className="w-3 h-3 text-white/30" />
                                    </div>
                                )}
                                <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover/avatar:opacity-100 transition-opacity bg-black/80 backdrop-blur-md px-2 py-1 rounded text-[8px] whitespace-nowrap z-50 border border-white/10 pointer-events-none">
                                    {c.login}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="flex flex-col">
                        <span className="text-[10px] text-white/80 font-mono">+{Math.max(0, contributors_count - 3)} more</span>
                        <AnimatePresence>
                            {isHovered ? (
                                <motion.span
                                    initial={{ opacity: 0, y: 5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 5 }}
                                    className={cn(
                                        "text-[9px] font-mono",
                                        status === "Stalled" ? "text-red-400" : "text-blue-400"
                                    )}
                                >
                                    Push: {timeSince(pushed_at)}
                                </motion.span>
                            ) : (
                                <span className="text-[9px] text-muted-foreground font-mono">Status: {status}</span>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                <button
                    className="p-2.5 rounded-2xl bg-white/5 border border-white/10 hover:bg-blue-500/20 hover:border-blue-500/30 transition-all group/link relative"
                    onClick={(e) => {
                        e.stopPropagation();
                        window.open(repoLink, '_blank');
                    }}
                >
                    <Github className="w-4 h-4 text-muted-foreground group-hover/link:text-white transition" />
                </button>
            </div>

            {/* Interactive Scan Line Effect */}
            <motion.div
                animate={{
                    top: isHovered ? ["-10%", "110%"] : "-10%",
                }}
                transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "linear"
                }}
                className={cn(
                    "absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent to-transparent pointer-events-none",
                    status === "Stalled" ? "via-red-500/20" : "via-blue-500/20"
                )}
            />
        </motion.div>
    );
};
