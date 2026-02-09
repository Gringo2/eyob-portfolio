"use client";
import React from "react";
import { motion } from "framer-motion";

export function AboutSection() {
    return (
        <section id="about" className="py-20 w-full">
            <div className="max-w-4xl mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="entropy-border rounded-2xl p-8 md:p-12 text-center relative overflow-hidden ai-scan"
                >
                    <div className="synaptic-glow -top-20 -left-20" />
                    <div className="synaptic-glow -bottom-20 -right-20" />
                    <div className="absolute top-6 right-8 system-commentary opacity-30">
                        MEM_DUMP: ARCH_EXP_01
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold mb-6 text-neutral-100 relative z-10">
                        About Me
                    </h2>
                    <p className="text-neutral-300 text-lg md:text-xl leading-relaxed relative z-10">
                        I’m a <span className="text-blue-400 font-semibold">system-level software architect</span> focused on building <span className="text-purple-400 font-semibold">AI-native developer tools</span>. My strength is designing complex systems that reduce cognitive load, automate repetitive work, and translate human intent into working software. I’ve built search engines, developer tooling, and automation systems, often under severe resource constraints, and I care deeply about <span className="text-neutral-100 font-medium">architecture, abstraction, and long-term leverage</span>.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
