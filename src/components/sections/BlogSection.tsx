"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { BlogModal } from "../ui/blog-modal";

export function BlogSection() {
    const [selectedPost, setSelectedPost] = useState<typeof posts[0] | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handlePostClick = (post: typeof posts[0]) => {
        setSelectedPost(post);
        setIsModalOpen(true);
    };

    return (
        <section id="blog" className="py-24 w-full relative overflow-hidden">
            <div className="max-w-5xl mx-auto px-4">
                <div className="flex flex-col items-center mb-16">
                    <div className="system-commentary mb-4 tracking-[0.4em] opacity-40">[ ARCHITECTURAL_LOGS ]</div>
                    <h2 className="text-3xl md:text-5xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 ai-scan">
                        The Reading Room
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {posts.map((post, idx) => (
                        <motion.div
                            key={post.hash}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            onClick={() => handlePostClick(post)}
                            className="group p-8 rounded-2xl bg-white/[0.01] border border-white/5 hover:border-blue-500/20 transition-all duration-500 cursor-pointer overflow-hidden relative aura-container"
                        >
                            <div className="synaptic-aura" />
                            <div className="system-commentary mb-2 opacity-30 flex justify-between items-center relative z-10">
                                <span>{post.date}</span>
                                <span className="text-[8px]">{post.hash}</span>
                            </div>
                            <h3 className="text-xl font-bold text-neutral-100 group-hover:text-blue-400 transition-colors mb-4 relative z-10">
                                {post.title}
                            </h3>
                            <p className="text-neutral-400 text-sm leading-relaxed mb-6 font-light relative z-10">
                                {post.excerpt}
                            </p>
                            <div className="flex items-center gap-4 relative z-10">
                                <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">{post.category}</span>
                                <span className="h-[1px] w-8 bg-white/10" />
                                <span className="text-[10px] font-mono text-neutral-500">{post.readTime}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <BlogModal
                post={selectedPost}
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </section>
    );
}

const posts = [
    {
        title: "Entropy in Large-Scale Systems",
        excerpt: "How systems naturally devolve into chaos, and the architectural patterns we use to maintain long-term order.",
        date: "2024.11.12",
        readTime: "8m read",
        category: "Architecture",
        hash: "0xFC_12A9",
        content: `Software systems, like all physical structures, are subject to the second law of thermodynamics: entropy. In the context of large-scale architecture, this manifests as technical debt, fragmented data models, and the slow erosion of abstraction layers.

        To counter this, we must implement 'negative entropy' patterns. This includes strict isolation of side-effects, immutable data streams, and automated system audits. Architecture is not a static blueprint but a continuous process of resisting decay.

        We often think of building features, but the real challenge is building the infrastructure that allows features to exist without destroying the system's integrity over time. This requires a shift from 'additive' development to 'systemic' curation.`
    },
    {
        title: "The AI-Native Developer Mindset",
        excerpt: "Moving from manual code execution to system-level orchestration. A guide to the next era of engineering.",
        date: "2024.10.05",
        readTime: "6m read",
        category: "Cognitive",
        hash: "0xAB_4422",
        content: `The era of 'manual coding' is coming to an end. We are entering the age of the 'System Orchestrator.' In this new paradigm, the developer's primary role is not to write every line of logic but to define the constraints, goals, and architectural frameworks within which AI agents operate.

        This requires a higher level of abstraction and a deeper understanding of system interactions. We are moving from microscopic focus to telescopic vision. The 'AI-native' builder treats LLMs as high-bandwidth cognitive layers that require precise alignment and rigorous verification.

        True leverage comes from building the tools that build the software. If you are still writing boilerplate in 2024, you are working as a compiler, not an architect. It is time to elevate our role.`
    }
];
