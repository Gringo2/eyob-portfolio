"use client";
import { cn } from "@/lib/utils";
import React, { useState } from "react";
import { BentoGrid, BentoGridItem } from "../ui/bento-grid";
import { ProjectModal } from "../ui/project-modal";
import {
    IconClipboardCopy,
    IconFileBroken,
    IconSignature,
    IconTableColumn,
} from "@tabler/icons-react";

export function ProjectsSection() {
    const [selectedProject, setSelectedProject] = useState<typeof items[0] | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleProjectClick = (project: typeof items[0]) => {
        setSelectedProject(project);
        setIsModalOpen(true);
    };

    return (
        <section id="projects" className="py-20 w-full relative overflow-hidden">
            <div className="synaptic-glow top-0 left-0 opacity-20" />
            <h2 className="text-3xl md:text-5xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 bg-opacity-50 mb-12 ai-scan">
                Featured Projects
            </h2>
            <BentoGrid className="max-w-4xl mx-auto md:auto-rows-[20rem]">
                {items.map((item, i) => (
                    <BentoGridItem
                        key={i}
                        title={item.title}
                        description={item.description}
                        header={item.header}
                        className={item.className}
                        icon={item.icon}
                        onClick={() => handleProjectClick(item)}
                    />
                ))}
            </BentoGrid>

            <ProjectModal
                project={selectedProject}
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </section>
    );
}

const Skeleton = () => (
    <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl relative overflow-hidden bg-white/[0.02]">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5" />
        <div className="synaptic-glow -top-10 -left-10 opacity-10" />
    </div>
);

const items = [
    {
        title: "Adulis: AI-Native Search Engine",
        description: "Designed retrieval, indexing, and search architectures for an AI-native search engine.",
        longDescription: "Adulis is a state-of-the-art search engine built from the ground up for the AI era. It moves beyond keyword matching to true semantic understanding and tool-augmented reasoning.",
        architecture: [
            "distributed_indexer: Scalable ingestion layer for multi-modal data streams.",
            "semantic_retriever: Vector-based embedding search with high-dimensionality nodes.",
            "orchestrator_layer: Dynamic model switching based on query complexity."
        ],
        diagram: {
            nodes: [
                { id: "1", label: "Data Stream", type: "input", x: 15, y: 50 },
                { id: "2", label: "Indexer", type: "process", x: 40, y: 30 },
                { id: "3", label: "Semantic Core", type: "process", x: 40, y: 70 },
                { id: "4", label: "Orchestrator", type: "process", x: 70, y: 50 },
                { id: "5", label: "Reasoning Engine", type: "output", x: 90, y: 50 },
            ],
            connections: [
                { from: "1", to: "2" },
                { from: "1", to: "3" },
                { from: "2", to: "4" },
                { from: "3", to: "4" },
                { from: "4", to: "5" },
            ]
        },
        stack: ["Next.js", "Python", "Go", "Pinecone", "OpenAI", "Kafka"],
        header: <Skeleton />,
        className: "md:col-span-2",
        icon: <IconClipboardCopy className="h-6 w-6 text-blue-400" />,
    },
    {
        title: "Forge: Developer Tooling",
        description: "Built code generation and scaffolding tools to reduce boilerplate.",
        longDescription: "Forge is an internal developer experience platform designed to automate the 'tedious' parts of system architecture. It generates production-ready codebases with integrated observability.",
        architecture: [
            "scaffold_engine: Template-based code generation with AST manipulation.",
            "workflow_automator: CI/CD integration for seamless deployment transitions.",
            "audit_trail: Real-time system health and generation logs."
        ],
        diagram: {
            nodes: [
                { id: "1", label: "Pattern Input", type: "input", x: 15, y: 50 },
                { id: "2", label: "AST Engine", type: "process", x: 50, y: 50 },
                { id: "3", label: "CI/CD Bridge", type: "output", x: 85, y: 30 },
                { id: "4", label: "Deploy Meta", type: "output", x: 85, y: 70 },
            ],
            connections: [
                { from: "1", to: "2" },
                { from: "2", to: "3" },
                { from: "2", to: "4" },
            ]
        },
        stack: ["TypeScript", "Rust", "Docker", "Terraform", "GitHub Actions"],
        header: <Skeleton />,
        className: "md:col-span-1",
        icon: <IconFileBroken className="h-6 w-6 text-purple-400" />,
    },
    {
        title: "System Architecture",
        description: "Designing large-scale systems with a focus on failure modes and edge cases.",
        longDescription: "A collection of architectural blueprints for high-availability systems. These patterns focus on graceful degradation, eventual consistency, and self-healing mechanisms.",
        architecture: [
            "fault_tolerance: Multi-region redundancy with intelligent load balancing.",
            "state_sync: Synchronizing distributed state across asynchronous nodes.",
            "observability_grid: End-to-end tracing and real-time anomaly detection."
        ],
        stack: ["AWS", "Kubernetes", "Redis", "PostgreSQL", "Prometheus"],
        header: <Skeleton />,
        className: "md:col-span-1",
        icon: <IconSignature className="h-6 w-6 text-emerald-400" />,
    },
    {
        title: "AI-Assisted Workflows",
        description: "Integrating AI as a co-architect in development processes.",
        longDescription: "Moving AI from a simple chat interface to a system-level collaborator. This project explores integrating LLMs into the actual IDE and CI/CD pipelines as autonomous quality gates.",
        architecture: [
            "cognitive_layer: Context-aware prompt engineering for architectural decisions.",
            "autonomous_gate: Automated code reviews and security audits via LLMs.",
            "feedback_loop: Reinforcement learning from developer interactions."
        ],
        stack: ["LangChain", "Node.js", "Python", "Zilliz", "Cloudflare Workers"],
        header: <Skeleton />,
        className: "md:col-span-2",
        icon: <IconTableColumn className="h-6 w-6 text-amber-400" />,
    },
];
