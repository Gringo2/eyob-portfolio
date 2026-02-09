"use client";
import React from "react";
import { motion } from "framer-motion";

interface Node {
    id: string;
    label: string;
    type: "input" | "process" | "output";
    x: number;
    y: number;
}

interface Connection {
    from: string;
    to: string;
}

export function SystemDiagram({ nodes, connections }: { nodes: Node[], connections: Connection[] }) {
    return (
        <div className="relative w-full h-[300px] bg-white/[0.01] rounded-2xl border border-white/5 overflow-hidden p-4">
            <div className="system-commentary absolute top-2 left-3 opacity-30 text-[8px]">
                DIAGRAM_RENDER_ENGINE: v1.0.4
            </div>

            <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <defs>
                    <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="rgba(59, 130, 246, 0.1)" />
                        <stop offset="50%" stopColor="rgba(59, 130, 246, 0.5)" />
                        <stop offset="100%" stopColor="rgba(59, 130, 246, 0.1)" />
                    </linearGradient>
                </defs>
                {connections.map((conn, idx) => {
                    const fromNode = nodes.find(n => n.id === conn.from);
                    const toNode = nodes.find(n => n.id === conn.to);
                    if (!fromNode || !toNode) return null;

                    return (
                        <g key={idx}>
                            <motion.line
                                x1={`${fromNode.x}%`}
                                y1={`${fromNode.y}%`}
                                x2={`${toNode.x}%`}
                                y2={`${toNode.y}%`}
                                stroke="url(#line-gradient)"
                                strokeWidth="1"
                                initial={{ pathLength: 0, opacity: 0 }}
                                animate={{ pathLength: 1, opacity: 1 }}
                                transition={{ duration: 1.5, delay: idx * 0.2 }}
                            />
                            <motion.circle
                                r="3"
                                fill="#3b82f6"
                                initial={{ offset: 0 }}
                                animate={{
                                    cx: [`${fromNode.x}%`, `${toNode.x}%`],
                                    cy: [`${fromNode.y}%`, `${toNode.y}%`]
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: "linear",
                                    delay: idx * 0.5
                                }}
                            />
                        </g>
                    );
                })}
            </svg>

            {nodes.map((node) => (
                <motion.div
                    key={node.id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    style={{
                        left: `${node.x}%`,
                        top: `${node.y}%`,
                        transform: 'translate(-50%, -50%)'
                    }}
                    className="absolute z-10"
                >
                    <div className={`px-3 py-1.5 rounded-lg backdrop-blur-md border flex flex-col items-center gap-1 ${node.type === 'input' ? 'border-blue-500/30 bg-blue-500/5' :
                            node.type === 'process' ? 'border-purple-500/30 bg-purple-500/5' :
                                'border-emerald-500/30 bg-emerald-500/5'
                        }`}>
                        <span className="system-commentary text-[7px] opacity-40 uppercase">{node.type}</span>
                        <span className="text-[10px] font-mono text-neutral-200 whitespace-nowrap">{node.label}</span>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
