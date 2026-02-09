"use client";
import { cn } from "@/lib/utils";
import { useRef } from "react";

export const BentoGrid = ({
    className,
    children,
}: {
    className?: string;
    children?: React.ReactNode;
}) => {
    return (
        <div
            className={cn(
                "grid md:auto-rows-[18rem] grid-cols-1 md:grid-cols-3 gap-4 max-w-7xl mx-auto ",
                className
            )}
        >
            {children}
        </div>
    );
};

export const BentoGridItem = ({
    className,
    title,
    description,
    header,
    icon,
    onClick,
}: {
    className?: string;
    title?: string | React.ReactNode;
    description?: string | React.ReactNode;
    header?: React.ReactNode;
    icon?: React.ReactNode;
    onClick?: () => void;
}) => {
    const itemRef = useRef<HTMLDivElement>(null);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!itemRef.current) return;
        const rect = itemRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        itemRef.current.style.setProperty("--mouse-x", `${x}%`);
        itemRef.current.style.setProperty("--mouse-y", `${y}%`);
    };

    return (
        <div
            ref={itemRef}
            onMouseMove={handleMouseMove}
            onClick={onClick}
            className={cn(
                "row-span-1 rounded-xl group/bento hover:shadow-2xl transition duration-500 p-4 justify-between flex flex-col space-y-4 entropy-border relative overflow-hidden ai-scan aura-container group cursor-pointer",
                className
            )}
        >
            <div className="synaptic-aura" />
            <div className="synaptic-glow -top-20 -left-20 opacity-10 group-hover/bento:opacity-20 transition-opacity duration-500" />

            <div className="relative z-10 flex justify-between items-start">
                <div className="relative z-10 w-full">{header}</div>
            </div>

            <div className="group-hover/bento:translate-x-2 transition duration-300 relative z-10">
                <div className="flex justify-between items-end mb-2">
                    {icon}
                    <span className="system-commentary opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        sys_node_active
                    </span>
                </div>
                <div className="font-sans font-bold text-neutral-200 mb-2">
                    {title}
                </div>
                <div className="font-sans font-normal text-neutral-400 text-xs">
                    {description}
                </div>
            </div>
        </div>
    );
};
