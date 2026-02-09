"use client";
import React, { useState, useEffect } from "react";
import { motion, useScroll } from "framer-motion";

export function SystemStatus() {
    const { scrollYProgress } = useScroll();
    const [scrollPercent, setScrollPercent] = useState(0);
    const [fps, setFps] = useState(60);
    const [loadTime, setLoadTime] = useState("0ms");

    useEffect(() => {
        // Scroll percent
        const unsubscribe = scrollYProgress.on("change", (latest) => {
            setScrollPercent(Math.round(latest * 100));
        });

        // FPS Mock (simulated system load)
        const fpsInterval = setInterval(() => {
            setFps(Math.floor(Math.random() * (62 - 58 + 1)) + 58);
        }, 2000);

        // Load time
        if (typeof window !== "undefined") {
            const timing = window.performance.timing;
            const load = timing.loadEventEnd - timing.navigationStart;
            setLoadTime(`${load > 0 ? load : 450}ms`);
        }

        return () => {
            unsubscribe();
            clearInterval(fpsInterval);
        };
    }, [scrollYProgress]);

    return (
        <div className="fixed bottom-6 left-6 z-[4000] hidden lg:block">
            <div className="flex flex-col gap-2 p-4 rounded-xl bg-black/40 backdrop-blur-md border border-white/5 ai-scan">
                <div className="flex items-center gap-4 justify-between min-w-[120px]">
                    <span className="system-commentary text-[8px] opacity-40 uppercase">DATA_FLUX</span>
                    <span className="font-mono text-[9px] text-blue-400">{scrollPercent}%</span>
                </div>
                <div className="flex items-center gap-4 justify-between">
                    <span className="system-commentary text-[8px] opacity-40 uppercase">SYNC_FPS</span>
                    <span className="font-mono text-[9px] text-emerald-400">{fps}</span>
                </div>
                <div className="flex items-center gap-4 justify-between">
                    <span className="system-commentary text-[8px] opacity-40 uppercase">INIT_LOAD</span>
                    <span className="font-mono text-[9px] text-purple-400">{loadTime}</span>
                </div>
                <div className="mt-2 pt-2 border-t border-white/5 flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse" />
                    <span className="system-commentary text-[7px] tracking-widest uppercase">system_active</span>
                </div>
            </div>
        </div>
    );
}
