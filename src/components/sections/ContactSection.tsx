"use client";
import React from "react";
import { motion } from "framer-motion";

export function ContactSection() {
    return (
        <section id="contact" className="py-20 w-full relative overflow-hidden">
            <div className="max-w-4xl mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="entropy-border rounded-2xl p-8 md:p-12 text-center relative overflow-hidden ai-scan"
                >
                    <div className="synaptic-glow -top-20 -left-20 opacity-30" />
                    <div className="synaptic-glow -bottom-20 -right-20 opacity-30" />
                    <h2 className="text-3xl md:text-4xl font-bold mb-6 text-neutral-100 relative z-10">
                        Let's Build Something Smarter
                    </h2>
                    <p className="text-neutral-300 text-lg mb-8 max-w-2xl mx-auto relative z-10">
                        I’m always open to discussing complex system architecture, AI deployment strategies, or new opportunities. Reach out if you want to build scalable, AI-native platforms.
                    </p>
                    <div className="flex justify-center relative z-10">
                        <a
                            href="mailto:eyob@example.com"
                            className="px-8 py-3 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-bold shadow-[0_0_20px_rgba(59,130,246,0.1)] hover:bg-blue-500/20 hover:shadow-[0_0_30px_rgba(59,130,246,0.2)] hover:scale-105 transition duration-300"
                        >
                            Get In Touch
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
