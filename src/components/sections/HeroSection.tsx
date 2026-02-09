"use client";
import { motion } from "framer-motion";
import { DecipherText } from "@/components/ui/decipher-text";

export function HeroSection() {
    return (
        <section className="h-[100vh] w-full flex flex-col items-center justify-center relative overflow-hidden">
            <div className="absolute top-32 left-8 md:left-12 system-commentary opacity-40 hidden md:block">
                SYS_BOOT_SEQUENCE: 0xFD32<br />
                COGNITIVE_LOAD: OPTIMAL<br />
                INTENT_TRANS: ENABLED
            </div>

            <div className="absolute bottom-32 right-8 md:right-12 system-commentary opacity-40 text-right hidden md:block">
                LOC: SYST_LAYER_0<br />
                ARCH: NEURO_SYNC<br />
                STATE: EVOLVING
            </div>

            <div className="z-10 text-center px-4">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.5 }}
                    transition={{ duration: 1 }}
                    className="system-commentary mb-6 tracking-[0.4em] text-[0.6rem] md:text-xs"
                >
                    [ INITIALIZING_COGNITIVE_LAYER ]
                </motion.div>

                <h1 className="text-5xl md:text-8xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-500 mb-8 tracking-tighter leading-none">
                    <DecipherText text="Eyob Egzio" />
                </h1>

                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1 }}
                    className="text-neutral-400 text-lg md:text-2xl max-w-2xl mx-auto mb-12 font-light tracking-wide px-4"
                >
                    System Designer • Software Architect • AI-Native Builder
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 1.2 }}
                    className="relative z-10 p-1 rounded-full overflow-hidden mb-12"
                >
                    <button className="px-10 py-4 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-bold shadow-[0_0_20px_rgba(59,130,246,0.1)] hover:bg-blue-500/20 hover:shadow-[0_0_30px_rgba(59,130,246,0.2)] transition duration-300 relative ai-scan overflow-hidden tracking-widest text-xs uppercase">
                        Explore Systems
                    </button>
                </motion.div>
            </div>
        </section>
    );
}
