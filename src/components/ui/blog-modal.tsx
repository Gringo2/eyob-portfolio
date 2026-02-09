"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import { X, Clock, Hash, Activity } from "lucide-react";

interface BlogPost {
    title: string;
    excerpt: string;
    content: string;
    date: string;
    readTime: string;
    category: string;
    hash: string;
}

export function BlogModal({
    post,
    isOpen,
    onClose,
}: {
    post: BlogPost | null;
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

    if (!post) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <BlogModalContent post={post} onClose={onClose} />
            )}
        </AnimatePresence>
    );
}

function BlogModalContent({ post, onClose }: { post: BlogPost; onClose: () => void }) {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        container: containerRef,
    });

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="absolute inset-0 bg-black/80 backdrop-blur-xl"
            />

            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="w-full max-w-5xl h-[90vh] bg-black/40 rounded-3xl backdrop-blur-3xl border border-white/10 relative z-10 overflow-hidden flex flex-col md:flex-row shadow-2xl"
            >
                {/* Local Scroll Progress */}
                <motion.div
                    className="absolute top-0 left-0 right-0 h-[2px] bg-blue-500 z-[110] origin-left"
                    style={{ scaleX: scrollYProgress }}
                />

                {/* Sidebar Metadata */}
                <div className="w-full md:w-64 border-b md:border-b-0 md:border-r border-white/5 p-6 flex flex-col justify-between bg-white/[0.01]">
                    <div className="space-y-8">
                        <div>
                            <div className="system-commentary mb-2 text-blue-400">INDEX_REFERENCE</div>
                            <div className="font-mono text-[10px] text-neutral-500">{post.hash}</div>
                        </div>
                        <div>
                            <div className="system-commentary mb-2 text-blue-400">METRICS</div>
                            <div className="space-y-4">
                                <div className="flex items-center gap-2 text-neutral-400">
                                    <Clock className="w-3 h-3" />
                                    <span className="text-[10px] font-mono">{post.readTime}</span>
                                </div>
                                <div className="flex items-center gap-2 text-neutral-400">
                                    <Hash className="w-3 h-3" />
                                    <span className="text-[10px] font-mono uppercase">{post.category}</span>
                                </div>
                                <div className="flex items-center gap-2 text-neutral-400">
                                    <Activity className="w-3 h-3" />
                                    <span className="text-[10px] font-mono italic">SYNC_ACTIVE</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="hidden md:block">
                        <div className="system-commentary opacity-20 text-[8px] tracking-[0.4em] transform -rotate-90 origin-left translate-y-20">
                            ALIGNED_SYSTEM_READ_v1.0.4
                        </div>
                    </div>
                </div>

                {/* Content Area */}
                <div
                    ref={containerRef}
                    className="flex-1 overflow-y-auto p-6 md:p-12 scrollbar-thin scrollbar-thumb-white/10"
                >
                    <button
                        onClick={onClose}
                        className="absolute top-6 right-6 p-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors z-[120] group"
                    >
                        <X className="w-5 h-5 text-neutral-400 group-hover:text-white" />
                    </button>

                    <div className="max-w-2xl mx-auto">
                        <div className="system-commentary mb-4 opacity-40">[ {post.date} ]</div>
                        <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-500 mb-10 leading-tight">
                            {post.title}
                        </h2>

                        <div className="prose prose-invert prose-neutral max-w-none">
                            {post.content.split('\n\n').map((para, i) => (
                                <p key={i} className="text-neutral-300 text-lg leading-relaxed mb-6 font-light">
                                    {para}
                                </p>
                            ))}
                        </div>

                        <div className="mt-20 pt-10 border-t border-white/5 flex flex-col items-center gap-4">
                            <div className="system-commentary text-blue-400/50">END_OF_TRANSMISSION</div>
                            <div className="h-20 w-[1px] bg-gradient-to-b from-blue-500/50 to-transparent" />
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}

