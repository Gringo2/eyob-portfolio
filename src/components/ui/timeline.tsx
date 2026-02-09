"use client";
import React from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { useRef } from "react";

interface TimelineEntry {
    title: string;
    content: React.ReactNode;
}

export const Timeline = ({ data }: { data: TimelineEntry[] }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start 10%", "end 50%"],
    });

    const height = useTransform(scrollYProgress, [0, 1], [0, 1200]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, ref: React.RefObject<HTMLDivElement | null>) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        ref.current.style.setProperty("--mouse-x", `${x}%`);
        ref.current.style.setProperty("--mouse-y", `${y}%`);
    };

    return (
        <div
            className="w-full bg-black font-sans md:px-10 relative overflow-hidden"
            ref={containerRef}
        >
            <div className="synaptic-glow top-20 left-1/4 opacity-10" />
            <div className="max-w-7xl mx-auto py-20 px-4 md:px-8 lg:px-10 relative z-10">
                <h2 className="text-3xl md:text-5xl font-bold mb-4 text-neutral-100 max-w-4xl ai-scan">
                    Professional Journey
                </h2>
                <div className="system-commentary mb-8 opacity-40">
                    [ ARCH_HISTORY_LOADED ] [ NODES_ACTIVE ]
                </div>
            </div>

            <div className="relative max-w-7xl mx-auto pb-20">
                {data.map((item, index) => {
                    // eslint-disable-next-line react-hooks/rules-of-hooks
                    const itemRef = useRef<HTMLDivElement>(null);
                    return (
                        <div
                            key={index}
                            ref={itemRef}
                            onMouseMove={(e) => handleMouseMove(e, itemRef)}
                            className="flex justify-start pt-10 md:pt-40 md:gap-10 group aura-container relative overflow-hidden p-6 rounded-2xl transition-all duration-500"
                        >
                            <div className="synaptic-aura" />
                            <div className="sticky flex flex-col md:flex-row z-40 items-center top-40 self-start max-w-xs lg:max-w-sm md:w-full">
                                <div className="h-10 absolute left-3 md:left-3 w-10 flex items-center justify-center">
                                    <div className="h-3 w-3 rounded-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.8)] animate-pulse" />
                                    <div className="absolute h-8 w-8 rounded-full border border-blue-500/20 animate-ping opacity-20" />
                                </div>
                                <div className="hidden md:block md:pl-20">
                                    <h3 className="text-xl md:text-5xl font-bold text-neutral-500 group-hover:text-blue-400/50 transition-colors duration-500">
                                        {item.title}
                                    </h3>
                                    <div className="system-commentary mt-2 opacity-0 group-hover:opacity-40 transition-opacity duration-500">
                                        node_id: 0x{index.toString(16).toUpperCase()}
                                    </div>
                                </div>
                            </div>

                            <div className="relative pl-20 pr-4 md:pl-4 w-full z-10">
                                <h3 className="md:hidden block text-2xl mb-4 text-left font-bold text-neutral-500">
                                    {item.title}
                                </h3>
                                <div className="p-6 rounded-2xl backdrop-blur-3xl entropy-border ai-scan bg-white/[0.01]">
                                    {item.content}
                                </div>
                            </div>
                        </div>
                    );
                })}
                <div
                    style={{
                        height: height + "px",
                    }}
                    className="absolute md:left-8 left-8 top-0 overflow-hidden w-[2px] bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-white/5 to-transparent to-[99%] "
                >
                    <motion.div
                        style={{
                            height: height,
                            opacity: 1,
                        }}
                        className="absolute inset-x-0 top-0 w-[2px] bg-gradient-to-b from-blue-500 via-purple-500 to-transparent from-[0%] via-[20%] rounded-full shadow-[0_0_10px_rgba(59,130,246,0.3)]"
                    />
                </div>
            </div>
        </div>
    );
};
