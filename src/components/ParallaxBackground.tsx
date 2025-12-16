"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef, useEffect, useState } from "react";

export default function ParallaxBackground() {
    const containerRef = useRef(null);
    const [isMobile, setIsMobile] = useState(false);

    // Optimize for mobile by reducing element count/animation complexity
    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    const { scrollYProgress } = useScroll({
        offset: ["start start", "end end"]
    });

    const springConfig = { stiffness: 100, damping: 30, restDelta: 0.001 };
    const scrollY = useSpring(scrollYProgress, springConfig);

    // Vertical Parallax Layers
    const y1 = useTransform(scrollY, [0, 1], ["0%", "50%"]);
    const y2 = useTransform(scrollY, [0, 1], ["0%", "-30%"]);
    const y3 = useTransform(scrollY, [0, 1], ["0%", "20%"]);
    const rotate = useTransform(scrollY, [0, 1], [0, 360]);

    return (
        <div ref={containerRef} className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#0D0D0D]">

            {/* --- LAYER 0: ATMOSPHERIC GLOW (Static mostly) --- */}
            <div className="absolute inset-0 opacity-40">
                <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-[#00FE8C] rounded-full blur-[150px] opacity-10 animate-pulse-slow"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] bg-[#1a1a1a] rounded-full blur-[120px] opacity-80"></div>
                <div className="absolute top-[40%] left-[30%] w-[30vw] h-[30vw] bg-purple-900/20 rounded-full blur-[100px]"></div>
            </div>

            {/* --- LAYER 1: 3D GEOMETRIC SHAPES (Mid-Ground) --- */}
            <motion.div style={{ y: y1 }} className="absolute inset-0">
                {/* 3D Cube-ish Shape */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
                    className="absolute top-[15%] right-[10%] w-32 h-32 md:w-64 md:h-64 opacity-20 border border-white/10 bg-gradient-to-br from-white/5 to-transparent backdrop-blur-sm rounded-3xl transform rotate-12"
                ></motion.div>

                {/* Floating Pyramid-ish Triangle */}
                <motion.div
                    animate={{ rotate: -360, y: [0, 30, 0] }}
                    transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                    className="absolute top-[60%] left-[5%] w-0 h-0 border-l-[50px] border-r-[50px] border-b-[100px] border-l-transparent border-r-transparent border-b-[#00FE8C]/10 opacity-30 backdrop-blur-md"
                ></motion.div>

                {/* Circle Ring */}
                <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-[80%] right-[30%] w-48 h-48 border border-white/5 rounded-full opacity-20"
                ></motion.div>
            </motion.div>

            {/* --- LAYER 2: THEMATIC ICONS & PARTICLES (Foreground) --- */}
            <motion.div style={{ y: y2 }} className="absolute inset-0">
                {/* Code Bracket */}
                <motion.svg
                    animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-[20%] left-[15%] w-16 h-16 text-white/5"
                    fill="currentColor" viewBox="0 0 24 24"
                >
                    <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" />
                </motion.svg>

                {/* Design Pen Tool */}
                <motion.svg
                    animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
                    transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-[50%] right-[15%] w-24 h-24 text-[#00FE8C]/5"
                    fill="currentColor" viewBox="0 0 24 24"
                >
                    <path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8zm-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12zm3-4C8.67 8 8 7.33 8 6.5S8.67 5 9.5 5s1.5.67 1.5 1.5S10.33 8 9.5 8zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 5 14.5 5s1.5.67 1.5 1.5S15.33 8 14.5 8zm3 4c-.83 0-1.5-.67-1.5-1.5S16.67 9 17.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
                </motion.svg>

                {/* Grid Pattern Mesh */}
                <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.03] pointer-events-none"></div>
            </motion.div>

            {/* --- LAYER 3: SCROLL INTERACTIVE (Fastest) --- */}
            <motion.div style={{ y: y3 }} className="absolute inset-0">
                {!isMobile && (
                    <motion.div
                        style={{ rotate }}
                        className="absolute top-[40%] left-[10%] w-20 h-20 border-2 border-dashed border-[#00FE8C]/20 rounded-full"
                    ></motion.div>
                )}
            </motion.div>

        </div>
    );
}
