"use client";

import React from "react";
import { motion } from "framer-motion";
import {
    SiGo,
    SiRust,
    SiTypescript,
    SiNextdotjs,
    SiDocker,
    SiKubernetes,
    SiTerraform,
    SiPostgresql,
    SiRedis,
    SiApachekafka,
    SiAmazonwebservices,
    SiOpenai,
    SiPython,
    SiReact,
} from "react-icons/si";
import { Network, Brain, Database, Layers } from "lucide-react";

const techCategories = [
    {
        title: "Systems & Architecture",
        skills: [
            { name: "System Design", icon: Network, color: "text-blue-500" },
            { name: "Architecture", icon: Layers, color: "text-blue-500" },
            { name: "Terraform", icon: SiTerraform, color: "text-purple-500" },
            { name: "Kubernetes", icon: SiKubernetes, color: "text-blue-600" },
        ]
    },
    {
        title: "AI-Native Engineering",
        skills: [
            { name: "LLM Ops", icon: SiOpenai, color: "text-green-500" },
            { name: "Vector DBs", icon: Database, color: "text-orange-500" },
            { name: "Python", icon: SiPython, color: "text-yellow-500" },
        ]
    },
    {
        title: "Backend & Platform",
        skills: [
            { name: "Go", icon: SiGo, color: "text-cyan-500" },
            { name: "Rust", icon: SiRust, color: "text-orange-600" },
            { name: "PostgreSQL", icon: SiPostgresql, color: "text-blue-400" },
            { name: "Redis", icon: SiRedis, color: "text-red-500" },
            { name: "Kafka", icon: SiApachekafka, color: "text-black dark:text-white" },
            { name: "AWS", icon: SiAmazonwebservices, color: "text-yellow-500" },
        ]
    },
    {
        title: "Frontend (Pragmatic)",
        skills: [
            { name: "TypeScript", icon: SiTypescript, color: "text-blue-600" },
            { name: "Next.js", icon: SiNextdotjs, color: "text-black dark:text-white" },
            { name: "React", icon: SiReact, color: "text-blue-400" },
        ]
    }
];

export function TechStack() {
    return (
        <div className="flex flex-col items-center justify-center w-full py-20 relative overflow-hidden">
            <div className="z-10 w-full max-w-7xl px-4">
                <h2 className="text-3xl md:text-5xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 bg-opacity-50 mb-12">
                    Technical Arsenal
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {techCategories.map((category, idx) => (
                        <div key={idx} className="entropy-border rounded-2xl p-6 relative overflow-hidden ai-scan">
                            <div className="synaptic-glow -top-20 -right-20 opacity-20" />
                            <h3 className="text-xl font-semibold text-neutral-200 mb-6 pb-2 relative z-10">{category.title}</h3>
                            <div className="flex flex-wrap gap-4 justify-start relative z-10">
                                {category.skills.map((tech, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                        viewport={{ once: true }}
                                        className="flex flex-col items-center gap-2 group cursor-pointer"
                                    >
                                        <div className={`p-3 rounded-lg entropy-border backdrop-blur-md transition-all duration-300 relative overflow-hidden`}>
                                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                            <tech.icon className={`w-6 h-6 ${tech.color} opacity-60 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-110 relative z-10`} />
                                        </div>
                                        <span className="text-xs text-neutral-400 group-hover:text-neutral-100 transition-colors duration-300 font-medium">
                                            {tech.name}
                                        </span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
