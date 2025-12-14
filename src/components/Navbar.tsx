"use client";

import { useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";

const navLinks = [
    { title: "HOME", href: "#" },
    { title: "WORK", href: "#work" },
    { title: "ABOUT", href: "#about" },
    { title: "CONTACT", href: "#contact" },
];

export default function Navbar() {
    const [isActive, setIsActive] = useState(false);
    const [hoveredLink, setHoveredLink] = useState<number | null>(null);

    // Mouse Parallax Logic
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Smooth out the mouse values
    const smoothX = useSpring(mouseX, { stiffness: 100, damping: 30 });
    const smoothY = useSpring(mouseY, { stiffness: 100, damping: 30 });

    // Map mouse to movement (Opposite direction for depth feel)
    const x = useTransform(smoothX, [-1, 1], [20, -20]);
    const y = useTransform(smoothY, [-1, 1], [20, -20]);

    const handleMouseMove = (e: React.MouseEvent) => {
        // Normalize mouse position from -1 to 1
        const { innerWidth, innerHeight } = window;
        const xPct = (e.clientX / innerWidth) - 0.5;
        const yPct = (e.clientY / innerHeight) - 0.5;

        mouseX.set(xPct * 2); // -1 to 1
        mouseY.set(yPct * 2);
    };

    return (
        <>
            {/* TOGGLE BUTTON */}
            <div
                onClick={() => setIsActive(!isActive)}
                className="fixed top-8 right-8 z-[60] w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex flex-col items-center justify-center gap-1 cursor-pointer hover:bg-white/20 transition-all active:scale-95 group mix-blend-difference"
            >
                <motion.div
                    animate={{ rotate: isActive ? 45 : 0, y: isActive ? 6 : 0 }}
                    className="w-6 h-0.5 bg-white group-hover:bg-[#39ff14] transition-colors"
                ></motion.div>
                <motion.div
                    animate={{ opacity: isActive ? 0 : 1 }}
                    className="w-6 h-0.5 bg-white group-hover:bg-[#39ff14] transition-colors"
                ></motion.div>
                <motion.div
                    animate={{ rotate: isActive ? -45 : 0, y: isActive ? -6 : 0 }}
                    className="w-6 h-0.5 bg-white group-hover:bg-[#39ff14] transition-colors"
                ></motion.div>
            </div>

            {/* FULLSCREEN MENU */}
            <AnimatePresence mode="wait">
                {isActive && (
                    <motion.div
                        initial={{ y: "-100%" }}
                        animate={{ y: "0%" }}
                        exit={{ y: "-100%" }}
                        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                        className="fixed inset-0 bg-[#050505] z-[50] flex flex-col md:flex-row overflow-hidden"
                        onMouseMove={handleMouseMove}
                    >
                        {/* BACKGROUND PATTERN - Moving Grid */}
                        <div className="absolute inset-0 opacity-10 pointer-events-none z-0">
                            <div className="w-full h-full" style={{ backgroundImage: "radial-gradient(#39ff14 1px, transparent 1px)", backgroundSize: "40px 40px" }}></div>
                        </div>

                        {/* LEFT SIDE - IMAGE SYSTEM */}
                        <div className="hidden md:flex w-1/2 h-full items-center justify-center relative p-20 z-10">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={hoveredLink !== null ? hoveredLink : "default"}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 1.05 }}
                                    transition={{ duration: 0.4 }}
                                    className="grid grid-cols-2 gap-4 w-full max-w-2xl"
                                    style={{ x, y }} /* APPLY MOUSE PARALLAX HERE */
                                >
                                    {[...Array(4)].map((_, i) => (
                                        <motion.div
                                            key={i}
                                            className="relative aspect-[3/4] overflow-hidden rounded-lg bg-white/5"
                                        >
                                            <img
                                                src="/hero_portrait.jpg"
                                                alt="Nav Visual"
                                                className={`w-full h-full object-cover grayscale transition-all duration-500 ${hoveredLink !== null ? 'grayscale-0 mix-blend-normal' : 'grayscale opacity-50'}`}
                                            />

                                            <div className="absolute inset-0 bg-[#39ff14] mix-blend-overlay opacity-0 transition-opacity duration-300"
                                                style={{ opacity: hoveredLink === i ? 0.3 : 0 }}>
                                            </div>
                                        </motion.div>
                                    ))}
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        {/* RIGHT SIDE - NAV LINKS (Centered, Smaller, Lower Contrast) */}
                        <div className="w-full md:w-1/2 h-full flex flex-col justify-center items-center relative z-20">
                            <div className="flex flex-col gap-4 text-center">
                                {navLinks.map((link, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: 100 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 100 }}
                                        transition={{ duration: 0.5, delay: 0.1 * index, ease: [0.76, 0, 0.24, 1] }}
                                        onMouseEnter={() => setHoveredLink(index)}
                                        onMouseLeave={() => setHoveredLink(null)}
                                        onClick={() => setIsActive(false)}
                                        className="overflow-hidden group cursor-pointer"
                                    >
                                        <a href={link.href} className="relative block text-[8vw] md:text-[5vw] font-bold leading-[1.1] text-white/40 transition-all duration-500 hover:text-white"
                                            style={{ fontFamily: '"Anton", sans-serif' }}
                                        >
                                            {/* SPLIT TEXT REVEAL EFFECT - Low Contrast to High Contrast */}
                                            <span className="inline-block transition-transform duration-500 group-hover:-translate-y-full">
                                                {link.title}
                                            </span>
                                            <span className="absolute left-0 top-0 inline-block translate-y-full transition-transform duration-500 group-hover:translate-y-0 text-[#39ff14]">
                                                {link.title}
                                            </span>
                                        </a>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* FOOTER INFO - Centered relative to right panel roughly */}
                        <div className="absolute bottom-10 right-0 md:right-20 flex gap-8 px-10 md:px-0 text-gray-500 font-mono text-sm uppercase">
                            <span>Facebook</span>
                            <span>Instagram</span>
                            <span>LinkedIn</span>
                        </div>

                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
