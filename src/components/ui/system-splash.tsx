"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BOOT_LOGS = [
    "INITIALIZING_BOOT_SEQUENCE...",
    "COGNITIVE_CORE_ID: 0xFD32_SYNC",
    "LOADING_SYNAPTIC_LAYER... [OK]",
    "ESTABLISHING_DATA_FLUX... [OK]",
    "MAPPING_NEURAL_NODES: 4,096 ACTIVE",
    "ENTROPY_CHECK_STABLE: 0.003ns",
    "DECODING_IDENTITY_HASH: eyob.ai.sync",
    "SYSTEM_READY: ESTABLISHING_AESTHETIC_LAYER",
];

export function SystemSplash({ onComplete }: { onComplete: () => void }) {
    const [currentLog, setCurrentLog] = useState(0);
    const [progress, setProgress] = useState(0);
    const [bootTime, setBootTime] = useState("");

    useEffect(() => {
        setBootTime(new Date().toLocaleTimeString());

        const logInterval = setInterval(() => {
            setCurrentLog((c) => {
                if (c >= BOOT_LOGS.length - 1) {
                    clearInterval(logInterval);
                    setTimeout(onComplete, 1000);
                    return c;
                }
                return c + 1;
            });
        }, 300);

        const progressInterval = setInterval(() => {
            setProgress((p) => {
                if (p >= 100) {
                    clearInterval(progressInterval);
                    return 100;
                }
                return p + 2;
            });
        }, 40);

        return () => {
            clearInterval(logInterval);
            clearInterval(progressInterval);
        };
    }, [onComplete]);

    return (
        <motion.div
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[200] bg-black flex flex-col items-center justify-center p-6"
        >
            <div className="w-full max-w-md">
                <div className="flex justify-between items-end mb-4">
                    <div className="system-commentary text-blue-400">SYS_AUTH_INTENT</div>
                    <div className="system-commentary opacity-40">{progress}%</div>
                </div>

                <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden mb-12">
                    <motion.div
                        className="h-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                    />
                </div>

                <div className="space-y-2 h-40 overflow-hidden font-mono text-[10px] md:text-xs">
                    <AnimatePresence mode="popLayout">
                        {BOOT_LOGS.slice(0, currentLog + 1).map((log, i) => (
                            <motion.div
                                key={log}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                className={i === currentLog ? "text-blue-400" : "text-neutral-600"}
                            >
                                <span className="opacity-30 mr-2">[{bootTime}]</span>
                                {log}
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                <motion.div
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="mt-12 text-center system-commentary opacity-40 text-[8px]"
                >
                    ALIGNED_COGNITIVE_SYSTEMS_v1.0.4
                </motion.div>
            </div>
        </motion.div>
    );
}
