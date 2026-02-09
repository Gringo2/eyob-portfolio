"use client";
import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const BackgroundBeams = ({ className }: { className?: string }) => {
    return (
        <div
            className={cn(
                "absolute inset-0 h-full w-full bg-neutral-950 overflow-hidden pointer-events-none opacity-50",
                className
            )}
        >
            <div className="absolute left-[50%] top-[50%] z-0 h-[200vh] w-[200vw] -translate-x-[50%] -translate-y-[50%]">
                <div className="absolute left-0 top-0 h-full w-full rotate-45 [background:conic-gradient(from_0deg_at_50%_50%,rgba(0,0,0,0)_0deg,rgba(0,0,0,0)_60deg,rgba(255,255,255,0.02)_120deg,rgba(0,0,0,0)_180deg)] blur-[100px]" />
            </div>
        </div>
    );
};
