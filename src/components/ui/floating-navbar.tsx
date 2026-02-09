"use client";
import React, { useState } from "react";
import {
    motion,
    AnimatePresence,
    useScroll,
    useMotionValueEvent,
} from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { IconDownload } from "@tabler/icons-react";

export const FloatingNav = ({
    navItems,
    className,
}: {
    navItems: {
        name: string;
        link: string;
        icon?: React.ReactNode;
    }[];
    className?: string;
}) => {
    const { scrollYProgress } = useScroll();

    const [visible, setVisible] = useState(true);

    useMotionValueEvent(scrollYProgress, "change", (current) => {
        // Check if current is not undefined and is a number
        if (typeof current === "number") {
            let direction = current! - scrollYProgress.getPrevious()!;

            if (scrollYProgress.get() < 0.05) {
                setVisible(true);
            } else {
                if (direction < 0) {
                    setVisible(true);
                } else {
                    setVisible(false);
                }
            }
        }
    });

    return (
        <AnimatePresence mode="wait">
            <motion.div
                initial={{
                    opacity: 1,
                    y: -100,
                }}
                animate={{
                    y: visible ? 0 : -100,
                    opacity: visible ? 1 : 0,
                }}
                transition={{
                    duration: 0.2,
                }}
                className={cn(
                    "flex max-w-fit fixed top-10 inset-x-0 mx-auto border border-white/5 rounded-full bg-black/40 backdrop-blur-xl z-[5000] pr-8 pl-8 py-3 items-center justify-center space-x-6 shadow-[0_0_20px_rgba(0,0,0,0.5)]",
                    className
                )}
            >
                {navItems.map((navItem, idx: number) => (
                    <Link
                        key={`link=${idx}`}
                        href={navItem.link}
                        className={cn(
                            "relative text-neutral-400 items-center flex space-x-1 hover:text-blue-400 transition-colors duration-300"
                        )}
                    >
                        <span className="block sm:hidden">{navItem.icon}</span>
                        <span className="hidden sm:block text-[10px] uppercase tracking-[0.2em] font-mono">{navItem.name}</span>
                    </Link>
                ))}

                <button
                    onClick={() => window.print()}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 hover:bg-blue-500/20 transition-all duration-300 group"
                >
                    <IconDownload className="h-4 w-4" />
                    <span className="hidden md:block text-[10px] font-mono uppercase tracking-widest">Specs</span>
                </button>

                {/* Scroll Progress Indicator */}
                <motion.div
                    className="absolute -bottom-px left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent origin-left"
                    style={{ scaleX: scrollYProgress }}
                />
            </motion.div>
        </AnimatePresence>
    );
};
