"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function ParallaxBackground() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        offset: ["start start", "end end"]
    });

    // Multiple Parallax Layers with different speeds
    const layer1Y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]); // Slowest
    const layer2Y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]); // Medium
    const layer3Y = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]); // Fastest

    return (
        <div ref={containerRef} className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#0D0D0D]">

            {/* Layer 1: Deep Dark Blobs (Very Slow) */}
            <motion.div style={{ y: layer1Y }} className="absolute inset-0 opacity-50">
                <div className="absolute top-[10%] left-[5%] w-[600px] h-[600px] bg-[#151515] rounded-full blur-[100px]"></div>
                <div className="absolute bottom-[20%] right-[10%] w-[800px] h-[800px] bg-[#121212] rounded-full blur-[120px]"></div>
            </motion.div>

            {/* Layer 2: Subtle Grid Pattern (Medium Speed) */}
            <motion.div style={{ y: layer2Y }} className="absolute inset-0 opacity-20">
                <div className="w-full h-[200%] bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px]"></div>
            </motion.div>

            {/* Layer 3: Floating Dark Shapes & Icons (Faster) */}
            <motion.div style={{ y: layer3Y }} className="absolute inset-0 pointer-events-none">
                {/* Floating Square */}
                <div className="absolute top-[30%] right-[20%] w-32 h-32 border border-[#222] rounded-3xl transform rotate-12 opacity-30"></div>
                {/* Floating Circle */}
                <div className="absolute top-[60%] left-[10%] w-24 h-24 border border-[#1A1A1A] rounded-full opacity-40"></div>
                {/* Large Angular Shape */}
                <div className="absolute top-[-10%] left-[40%] w-[400px] h-[400px] border border-[#111] rounded-full opacity-20 transform rotate-45"></div>

                {/* EXTRA ICONS (Distributed) */}

                {/* Code Icon */}
                <svg className="absolute top-[80%] right-[10%] opacity-10" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1">
                    <polyline points="16 18 22 12 16 6"></polyline>
                    <polyline points="8 6 2 12 8 18"></polyline>
                </svg>

                {/* Layers Icon */}
                <svg className="absolute top-[50%] left-[15%] opacity-10" width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="#00FE8C" strokeWidth="1">
                    <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                    <polyline points="2 17 12 22 22 17"></polyline>
                    <polyline points="2 12 12 17 22 12"></polyline>
                </svg>

                {/* Mobile Icon */}
                <svg className="absolute top-[25%] left-[5%] opacity-10 rotate-[-15deg]" width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1">
                    <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
                    <line x1="12" y1="18" x2="12.01" y2="18"></line>
                </svg>

                {/* Bulb Icon */}
                <svg className="absolute top-[10%] left-[60%] opacity-10" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1">
                    <path d="M9 18h6"></path>
                    <path d="M10 22h4"></path>
                    <path d="M15.09 14c.18-.9.93-1.54 1.86-1.78A6 6 0 0 0 12 2a6 6 0 0 0-4.95 10.22c.93.24 1.68.88 1.86 1.78"></path>
                </svg>
            </motion.div>
        </div>
    );
}
