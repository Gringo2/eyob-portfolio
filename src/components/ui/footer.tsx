"use client";
import React from "react";
import { Github, Linkedin, Twitter } from "lucide-react";

export function Footer() {
    return (
        <footer className="w-full py-10 bg-black text-neutral-400 relative z-20">
            <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="text-center md:text-left">
                    <p className="font-semibold text-neutral-100">Eyob Egzio</p>
                    <p className="text-sm">Building systems for the AI era.</p>
                </div>

                <div className="flex gap-6">
                    <a href="#" className="hover:text-blue-500 transition-colors"><Github className="w-5 h-5" /></a>
                    <a href="#" className="hover:text-blue-500 transition-colors"><Linkedin className="w-5 h-5" /></a>
                    <a href="#" className="hover:text-blue-500 transition-colors"><Twitter className="w-5 h-5" /></a>
                </div>

                <div className="text-xs text-neutral-500">
                    &copy; {new Date().getFullYear()} Eyob Egzio. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
