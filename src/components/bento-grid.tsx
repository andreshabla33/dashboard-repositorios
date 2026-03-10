"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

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
                "grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-7xl mx-auto auto-rows-[16rem]",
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
    span = "md:col-span-1",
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
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className={cn(
                "row-span-1 border border-white/[0.1] rounded-3xl glass-dark spatial-shadow p-6 flex flex-col justify-between space-y-4 group/bento transition duration-200",
                span,
                className
            )}
        >
            <div className="flex flex-col space-y-4 h-full">
                {header}
                <div className="group-hover/bento:translate-x-2 transition duration-200">
                    {icon}
                    <div className="font-bold text-white mb-2 mt-2">
                        {title}
                    </div>
                    <div className="font-mono text-xs text-muted-foreground line-clamp-2">
                        {description}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};
