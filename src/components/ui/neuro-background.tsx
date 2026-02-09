"use client";
import { useEffect, useRef } from "react";

interface Node {
    x: number;
    y: number;
    vx: number;
    vy: number;
    id: number;
}

interface Pulse {
    startNode: Node;
    endNode: Node;
    progress: number;
    speed: number;
}

export function NeuroBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const mouseRef = useRef({ x: 0, y: 0, active: false });

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d", { alpha: true });
        if (!ctx) return;

        const resizeCanvas = () => {
            const dpr = window.devicePixelRatio || 1;
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;
            ctx.scale(dpr, dpr);
            canvas.style.width = `${window.innerWidth}px`;
            canvas.style.height = `${window.innerHeight}px`;
        };
        resizeCanvas();
        window.addEventListener("resize", resizeCanvas);

        const handleMouseMove = (e: MouseEvent) => {
            mouseRef.current = { x: e.clientX, y: e.clientY, active: true };
        };
        const handleMouseLeave = () => {
            mouseRef.current.active = false;
        };
        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("mouseleave", handleMouseLeave);

        const nodes: Node[] = [];
        const nodeCount = 60; // Slightly reduced for smoother performance
        const pulses: Pulse[] = [];

        // Initialize nodes
        for (let i = 0; i < nodeCount; i++) {
            nodes.push({
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3,
                id: i,
            });
        }

        let frameCount = 0;
        const animate = () => {
            frameCount++;
            ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

            // Update and draw nodes
            nodes.forEach((node) => {
                // Mouse reactivity
                if (mouseRef.current.active) {
                    const dx = mouseRef.current.x - node.x;
                    const dy = mouseRef.current.y - node.y;
                    const distSq = dx * dx + dy * dy;
                    if (distSq < 62500) { // 250 * 250
                        const dist = Math.sqrt(distSq);
                        const force = (250 - dist) / 250;
                        node.vx += dx * force * 0.0008;
                        node.vy += dy * force * 0.0008;
                    }
                }

                // Dampening
                node.vx *= 0.98;
                node.vy *= 0.98;

                node.x += node.vx;
                node.y += node.vy;

                if (node.x < 0) node.x = window.innerWidth;
                if (node.x > window.innerWidth) node.x = 0;
                if (node.y < 0) node.y = window.innerHeight;
                if (node.y > window.innerHeight) node.y = 0;

                ctx.beginPath();
                ctx.arc(node.x, node.y, 1.1, 0, Math.PI * 2);
                ctx.fillStyle = "rgba(147, 197, 253, 0.3)";
                ctx.fill();
            });

            // Draw connections - Optimized: only check every few frames for random pulse creation
            nodes.forEach((node, i) => {
                nodes.slice(i + 1).forEach((otherNode) => {
                    const dx = node.x - otherNode.x;
                    const dy = node.y - otherNode.y;
                    const distSq = dx * dx + dy * dy;

                    if (distSq < 32400) { // 180 * 180
                        const distance = Math.sqrt(distSq);
                        ctx.beginPath();
                        ctx.moveTo(node.x, node.y);
                        ctx.lineTo(otherNode.x, otherNode.y);
                        const opacity = (1 - distance / 180) * 0.12;
                        ctx.strokeStyle = `rgba(147, 197, 253, ${opacity})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();

                        // Randomly create pulses
                        if (frameCount % 2 === 0 && Math.random() < 0.005 && pulses.length < 15) {
                            pulses.push({
                                startNode: node,
                                endNode: otherNode,
                                progress: 0,
                                speed: 0.006 + Math.random() * 0.012,
                            });
                        }
                    }
                });
            });

            // Update and draw pulses
            for (let i = pulses.length - 1; i >= 0; i--) {
                const pulse = pulses[i];
                pulse.progress += pulse.speed;

                if (pulse.progress >= 1) {
                    pulses.splice(i, 1);
                    continue;
                }

                const px = pulse.startNode.x + (pulse.endNode.x - pulse.startNode.x) * pulse.progress;
                const py = pulse.startNode.y + (pulse.endNode.y - pulse.startNode.y) * pulse.progress;

                ctx.beginPath();
                ctx.arc(px, py, 2, 0, Math.PI * 2);
                ctx.fillStyle = "rgba(255, 255, 255, 0.6)";
                ctx.fill();
            }

            requestAnimationFrame(animate);
        };

        animate();

        return () => {
            window.removeEventListener("resize", resizeCanvas);
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("mouseleave", handleMouseLeave);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 pointer-events-none z-0 will-change-transform"
            style={{ opacity: 0.4 }}
        />
    );
}
