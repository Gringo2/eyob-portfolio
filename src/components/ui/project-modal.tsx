"use client";
import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { SystemDiagram } from "./system-diagram";

interface Project {
    title: string;
    description: string;
    longDescription: string;
    architecture: string[];
    stack: string[];
    icon: React.ReactNode;
    diagram?: {
        nodes: any[];
        connections: any[];
    };
}

export function ProjectModal({
    project,
    isOpen,
    onClose,
}: {
    project: Project | null;
    isOpen: boolean;
    onClose: () => void;
}) {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isOpen]);

    if (!project) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/60 backdrop-blur-md"
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl backdrop-blur-3xl bg-white/[0.02] entropy-border relative z-10 p-6 md:p-12 scrollbar-hide"
                    >
                        <button
                            onClick={onClose}
                            className="absolute top-6 right-6 p-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors z-20 group"
                        >
                            <X className="w-5 h-5 text-neutral-400 group-hover:text-white" />
                        </button>

                        <div className="synaptic-glow -top-40 -left-40 opacity-20" />
                        <div className="synaptic-glow -bottom-40 -right-40 opacity-10" />

                        <div className="relative z-10">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="p-3 rounded-2xl bg-blue-500/10 border border-blue-500/20">
                                    {project.icon}
                                </div>
                                <div>
                                    <div className="system-commentary mb-1">PROJECT_ARCHIVE_SECURITY_L3</div>
                                    <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-500">
                                        {project.title}
                                    </h2>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                                <div className="md:col-span-2 space-y-8">
                                    <section>
                                        <div className="system-commentary mb-4 opacity-50 flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                                            DESCRIPTION_LAYER
                                        </div>
                                        <p className="text-neutral-300 text-lg leading-relaxed font-light">
                                            {project.longDescription}
                                        </p>
                                    </section>

                                    <section>
                                        <div className="system-commentary mb-4 opacity-50 flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
                                            ARCHITECTURE_NODES
                                        </div>

                                        {project.diagram && (
                                            <div className="mb-8">
                                                <SystemDiagram nodes={project.diagram.nodes} connections={project.diagram.connections} />
                                            </div>
                                        )}

                                        <div className="space-y-4">
                                            {project.architecture.map((item, idx) => (
                                                <div key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-white/[0.01] border border-white/5 ai-scan">
                                                    <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                                                    <p className="text-neutral-400 text-sm leading-relaxed">{item}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </section>
                                </div>

                                <div className="space-y-8">
                                    <section>
                                        <div className="system-commentary mb-4 opacity-50">STACK_COMPOSITION</div>
                                        <div className="flex flex-wrap gap-2">
                                            {project.stack.map((s, idx) => (
                                                <span key={idx} className="px-3 py-1 rounded-lg bg-blue-500/5 border border-blue-500/10 text-[10px] text-blue-400 uppercase tracking-tighter">
                                                    {s}
                                                </span>
                                            ))}
                                        </div>
                                    </section>

                                    <section className="p-6 rounded-2xl bg-white/[0.02] border border-white/5">
                                        <div className="system-commentary mb-4 opacity-50">SYSTEM_METRICS</div>
                                        <div className="space-y-4">
                                            <div>
                                                <div className="text-[10px] text-neutral-500 uppercase mb-1">Scale</div>
                                                <div className="text-sm font-bold text-neutral-300">Enterprise_Ready</div>
                                            </div>
                                            <div>
                                                <div className="text-[10px] text-neutral-500 uppercase mb-1">Integrity</div>
                                                <div className="text-sm font-bold text-neutral-300 truncate">SHA256: 0xFD...239</div>
                                            </div>
                                        </div>
                                    </section>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
