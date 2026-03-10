"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

/**
 * BentoGrid — Responsive Strategy (2026 Best Practices):
 *  - Mobile  (<640px):  1 col, auto row height
 *  - Tablet  (640-1023): 2 cols
 *  - Desktop (1024-1279): 3 cols
 *  - Wide    (>=1280):   4 cols
 *
 * Row height scales with breakpoint to avoid oversized cards on small screens.
 */
export const BentoGrid = ({
    className,
    children,
}: {
    className?: string;
    children?: ReactNode;
}) => {
    return (
        <div
            className={cn(
                // Mobile-first: single column, auto row height
                "grid grid-cols-1 gap-3",
                // Tablet: 2 columns
                "sm:grid-cols-2 sm:gap-4",
                // Desktop: 3 columns
                "lg:grid-cols-3 lg:gap-4",
                // Wide: 4 columns
                "xl:grid-cols-4 xl:gap-5",
                // Row heights per breakpoint
                "auto-rows-auto",
                "sm:auto-rows-[14rem]",
                "lg:auto-rows-[15rem]",
                "xl:auto-rows-[16rem]",
                "max-w-7xl mx-auto",
                className
            )}
        >
            {children}
        </div>
    );
};

export const BentoGridItem = ({
    className,
    title,
    description,
    header,
    icon,
    span = "col-span-1",
}: {
    className?: string;
    title?: string | ReactNode;
    description?: string | ReactNode;
    header?: ReactNode;
    icon?: ReactNode;
    span?: string;
}) => {
    return (
        <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className={cn(
                "row-span-1 border border-white/[0.1] rounded-3xl glass-dark spatial-shadow",
                "p-4 sm:p-5 md:p-6",
                "flex flex-col justify-between space-y-4",
                "group/bento transition duration-200",
                span,
                className
            )}
        >
            <div className="flex flex-col space-y-4 h-full">
                {header}
                <div className="group-hover/bento:translate-x-2 transition duration-200">
                    {icon}
                    <div className="font-bold text-white mb-1 mt-2 text-sm sm:text-base">
                        {title}
                    </div>
                    <div className="font-mono text-[10px] sm:text-xs text-muted-foreground line-clamp-2">
                        {description}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};
