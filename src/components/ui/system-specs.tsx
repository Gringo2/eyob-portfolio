"use client";
import React from "react";

export function SystemSpecs() {
    return (
        <div className="hidden print:block print:bg-white print:text-black p-10 font-mono text-sm leading-relaxed max-w-4xl mx-auto">
            {/* Header */}
            <header className="border-b-2 border-black pb-8 mb-8 flex justify-between items-start">
                <div>
                    <h1 className="text-4xl font-bold uppercase tracking-tighter mb-2">Eyob Egzio</h1>
                    <p className="text-lg font-bold">SYSTEM ARCHITECT | AI SOLUTIONS ENGINEER</p>
                    <p className="mt-4">CORE_IDENTITY_HASH: 0xFD32_A77B_SYNC</p>
                </div>
                <div className="text-right">
                    <p>SPEC_VERSION: 1.0.4</p>
                    <p>EXPORT_DATE: {new Date().toLocaleDateString()}</p>
                    <p>LOC: SYST_LAYER_0 (Remotely)</p>
                </div>
            </header>

            {/* Summary */}
            <section className="mb-8">
                <h2 className="text-xl font-bold uppercase border-b border-black mb-4">Architecture_Overview</h2>
                <p>
                    High-performance software architect specializing in AI-native developer tools and distributed systems.
                    Proven track record in reducing cognitive load through intelligent abstraction and automated orchestration.
                </p>
            </section>

            {/* Experience */}
            <section className="mb-8">
                <h2 className="text-xl font-bold uppercase border-b border-black mb-4">System_History (Experience)</h2>
                <div className="space-y-6">
                    <div>
                        <div className="flex justify-between font-bold">
                            <span>Senior System Architect</span>
                            <span>2024 - Present</span>
                        </div>
                        <p className="italic mb-2">Leading architectural decisions for high-scale, AI-native platforms.</p>
                        <ul className="list-disc list-inside ml-4">
                            <li>Designing event-driven architectures using Kafka and Go.</li>
                            <li>Orchestrating LLM workflows for developer tooling.</li>
                            <li>Optimizing cloud infrastructure on AWS and Kubernetes.</li>
                        </ul>
                    </div>
                    <div>
                        <div className="flex justify-between font-bold">
                            <span>Software Architect & Lead Engineer</span>
                            <span>2021 - 2024</span>
                        </div>
                        <p className="italic mb-2">Built and scaled core backend services and developer platforms.</p>
                        <ul className="list-disc list-inside ml-4">
                            <li>Refactored legacy monoliths into highly-available microservices.</li>
                            <li>Implemented CI/CD pipelines reducing deployment time by 60%.</li>
                            <li>Mentored engineering teams on system design patterns.</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Projects */}
            <section className="mb-8 font-mono">
                <h2 className="text-xl font-bold uppercase border-b border-black mb-4">Module_Portfolio (Projects)</h2>
                <div className="grid grid-cols-2 gap-6">
                    <div className="border border-black p-4">
                        <p className="font-bold underline">Adulis: AI Search</p>
                        <p className="text-xs mt-2">Distributed indexer & semantic retriever with high-dimensionality vector nodes.</p>
                    </div>
                    <div className="border border-black p-4">
                        <p className="font-bold underline">Forge: Dev Tooling</p>
                        <p className="text-xs mt-2">Code generation engine with AST manipulation and CI/CD bridge.</p>
                    </div>
                </div>
            </section>

            {/* Tech Stack */}
            <section className="mb-8">
                <h2 className="text-xl font-bold uppercase border-b border-black mb-4">Technical_Specifications</h2>
                <div className="grid grid-cols-4 gap-4 text-xs">
                    <div>
                        <p className="font-bold">[LANGUAGES]</p>
                        <p>Go, Python, TypeScript, Rust</p>
                    </div>
                    <div>
                        <p className="font-bold">[CLOUD/INFRA]</p>
                        <p>AWS, K8s, Docker, Terraform</p>
                    </div>
                    <div>
                        <p className="font-bold">[DATABASES]</p>
                        <p>PostgreSQL, Redis, Pinecone, Zilliz</p>
                    </div>
                    <div>
                        <p className="font-bold">[AI/ML]</p>
                        <p>LangChain, OpenAI, LLM_Orch</p>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="mt-20 pt-8 border-t border-black text-center text-xs opacity-50">
                <p>CONFIDENTIAL_ARCHITECTURAL_SPEC // FOR_AUTHORIZED_REVIEW_ONLY</p>
                <p>SIGNED_BY: EYOB_EGZIO // END_OF_SPEC</p>
            </footer>
        </div>
    );
}
