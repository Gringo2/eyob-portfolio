"use client";
import React from "react";
import { Timeline } from "@/components/ui/timeline";

export function ExperienceSection() {
    const data = [
        {
            title: "2024 - Present",
            content: (
                <div>
                    <div className="flex justify-between items-start mb-4">
                        <h4 className="text-neutral-200 text-lg md:text-2xl font-bold">
                            Senior System Architect
                        </h4>
                        <span className="system-commentary opacity-50">EXEC_STATUS: ACTIVE</span>
                    </div>
                    <p className="text-neutral-300 text-sm md:text-base mb-4 leading-relaxed font-light">
                        Leading architectural decisions for high-scale, AI-native platforms.
                        Focusing on systemic orchestration and data entropy management.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-3 rounded-lg bg-blue-500/5 border border-blue-500/10">
                            <div className="system-commentary mb-2">sub_system_01</div>
                            <p className="text-xs text-neutral-400">Designing event-driven architectures using Kafka and Go.</p>
                        </div>
                        <div className="p-3 rounded-lg bg-purple-500/5 border border-purple-500/10">
                            <div className="system-commentary mb-2">sub_system_02</div>
                            <p className="text-xs text-neutral-400">Orchestrating LLM workflows for developer tooling.</p>
                        </div>
                    </div>
                    <div className="mt-6 pt-4 border-t border-white/5 flex gap-4 overflow-x-auto pb-2">
                        <span className="system-commentary whitespace-nowrap">#dist_sys</span>
                        <span className="system-commentary whitespace-nowrap">#ai_orch</span>
                        <span className="system-commentary whitespace-nowrap">#cloud_native</span>
                    </div>
                </div>
            ),
        },
        {
            title: "2021 - 2024",
            content: (
                <div>
                    <div className="flex justify-between items-start mb-4">
                        <h4 className="text-neutral-200 text-lg md:text-2xl font-bold">
                            Software Architect & Lead Engineer
                        </h4>
                        <span className="system-commentary opacity-50">NODE: COMPLETE</span>
                    </div>
                    <p className="text-neutral-300 text-sm md:text-base mb-4 leading-relaxed font-light">
                        Built and scaled core backend services and developer platforms. Optimized for 99.99% uptime and low-latency data streams.
                    </p>
                    <div className="space-y-3">
                        <div className="flex items-center gap-3">
                            <div className="h-1 w-1 rounded-full bg-blue-400" />
                            <p className="text-sm text-neutral-400">Refactored legacy monoliths into highly-available microservices.</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="h-1 w-1 rounded-full bg-blue-400" />
                            <p className="text-sm text-neutral-400">Implemented CI/CD pipelines reducing deployment time by 60%.</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="h-1 w-1 rounded-full bg-blue-400" />
                            <p className="text-sm text-neutral-400">Mentored engineering teams on system design patterns.</p>
                        </div>
                    </div>
                    <div className="mt-6 overflow-hidden h-10 relative opacity-20">
                        <div className="system-commentary absolute top-0 animate-marquee whitespace-nowrap">
                            ARCH_EXP_02: REFACTOR_SUCCESS - CI_CD_STABLE - TEAM_MENTORSHIP_ACTIVE - PERFORMANCE_GAIN_40%
                        </div>
                    </div>
                </div>
            ),
        },
        {
            title: "2018 - 2021",
            content: (
                <div>
                    <div className="flex justify-between items-start mb-4">
                        <h4 className="text-neutral-200 text-lg md:text-2xl font-bold">
                            Full Stack Engineer
                        </h4>
                        <span className="system-commentary opacity-50">ROOT_INIT: DONE</span>
                    </div>
                    <p className="text-neutral-300 text-sm md:text-base mb-4 leading-relaxed font-light">
                        Developed robust web applications and internal tools. Focused on the bridge between human intent and machine execution.
                    </p>
                    <div className="p-4 rounded-xl bg-neutral-900/40 border border-white/5 backdrop-blur-sm">
                        <div className="flex flex-wrap gap-2">
                            {["React", "Next.js", "System APIs", "REST", "SQL", "Automation"].map((tag) => (
                                <span key={tag} className="px-2 py-1 rounded-md bg-white/5 text-[10px] text-neutral-400 border border-white/5 uppercase tracking-tighter">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            ),
        },
    ];
    return (
        <div className="w-full relative">
            <Timeline data={data} />
        </div>
    );
}
