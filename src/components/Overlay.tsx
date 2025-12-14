"use client";

import { ReactLenis } from "lenis/react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const projects = [
    {
        title: "PREMIUM STORE",
        year: "2024",
        cat: "ECOMMERCE",
        color: "group-hover:text-[#39ff14]" // Neon hover
    },
    {
        title: "RESTAURANT OS",
        year: "2023",
        cat: "ADMIN PANEL",
        color: "group-hover:text-[#39ff14]"
    },
    {
        title: "LOGISTICS AUTH",
        year: "2025",
        cat: "SYSTEMS",
        color: "group-hover:text-[#39ff14]"
    },
];

import Navbar from "./Navbar";
import ParallaxElement from "./ParallaxElement";

export default function Overlay() {
    const container = useRef(null);
    const horizontalRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: container,
        offset: ["start start", "end end"],
    });

    // Parallax transforms for the Photo Section
    const yText = useTransform(scrollYProgress, [0.1, 0.4], [0, 200]);
    const yImage = useTransform(scrollYProgress, [0.1, 0.4], [0, -100]); // Moves opposite to text

    // Horizontal Scroll Logic
    // We need a separate useScroll for the horizontal section relative to the viewport
    // or use the main scroll to drive x-translation.
    // Standard pattern: Pin the container and translate.
    // However, standard Lenis + Framer horizontal scroll often involves a sticky container.

    // Let's assume the horizontal section is just "Projects"
    // We will map the MAIN page scroll to horizontal movement for that specific section
    // But that requires knowing the start/end pixels of that section. 

    // Better approach for clarity: Use a Sticky Wrapper for the horizontal part inside the layout.

    // Ref for the sticky container
    const targetRef = useRef(null);
    const { scrollYProgress: scrollYProgressHorz } = useScroll({
        target: targetRef,
        // When the top of the container hits the top of the window, start scrubbing
        offset: ["start start", "end end"]
    });

    const x = useTransform(scrollYProgressHorz, [0, 1], ["0%", "-75%"]);

    return (
        <ReactLenis root>
            <Navbar />
            <div ref={container} className="relative w-full z-10 selection:bg-[#39ff14] selection:text-black">

                {/* HERO */}
                {/* HERO - SERIF LUXURY STYLE */}
                <section className="h-screen flex flex-col justify-center items-center relative z-20 overflow-hidden bg-black text-white">

                    {/* BACKGROUND MARQUEE TEXT */}
                    <ParallaxElement speed={-0.5} className="absolute inset-0 flex flex-col justify-center opacity-20 select-none pointer-events-none">
                        {/* Line 1 - Moving Left */}
                        <div className="whitespace-nowrap flex overflow-hidden mb-4">
                            <motion.div
                                initial={{ x: 0 }}
                                animate={{ x: "-50%" }}
                                transition={{ repeat: Infinity, ease: "linear", duration: 30 }} // Slower
                                className="flex gap-20"
                            >
                                {[...Array(4)].map((_, i) => (
                                    <h1 key={i} className="text-[10vw] font-normal tracking-wide shrink-0" style={{ fontFamily: '"Anton", sans-serif' }}>
                                        KAZI TAMIM
                                    </h1>
                                ))}
                            </motion.div>
                        </div>

                        {/* Line 2 - Moving Right */}
                        <div className="whitespace-nowrap flex overflow-hidden">
                            <motion.div
                                initial={{ x: "-50%" }}
                                animate={{ x: 0 }}
                                transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
                                className="flex gap-20"
                            >
                                {[...Array(4)].map((_, i) => (
                                    <h1 key={i} className="text-[10vw] font-normal text-transparent stroke-text shrink-0" style={{ fontFamily: '"Anton", sans-serif', WebkitTextStroke: "1px white" }}>
                                        ISHTIAQUE
                                    </h1>
                                ))}
                            </motion.div>
                        </div>
                    </ParallaxElement>

                    {/* CENTRAL IMAGE (Smaller) */}
                    <ParallaxElement speed={0.2} className="relative z-30">
                        <motion.div
                            className="w-[220px] h-[330px] md:w-[280px] md:h-[420px] perspective-1000"
                            whileHover={{ scale: 1.05 }}
                        >
                            <div className="w-full h-full relative group transition-transform duration-100 ease-out preserve-3d">
                                <Image
                                    src="/hero_portrait.jpg"
                                    alt="Hero"
                                    fill
                                    className="object-cover rounded-sm grayscale group-hover:grayscale-0 transition-all duration-700 shadow-xl"
                                />

                                {/* REMOVED SIGNATURE OVERLAY */}
                            </div>
                        </motion.div>
                    </ParallaxElement>

                    <div className="absolute bottom-10 flex justify-between w-full px-20 font-mono text-xs uppercase z-30 tracking-widest text-gray-500">
                        <ParallaxElement speed={0.5}><span>Scroll to Explore</span></ParallaxElement>
                        <ParallaxElement speed={0.5}><span>Based in Bangladesh</span></ParallaxElement>
                    </div>
                </section>

                {/* HORIZONTAL SCROLL SECTION (PROJECTS) */}
                {/* We make this container 300vh tall to give us scrolling space to drive the animation */}
                <section ref={targetRef} className="relative h-[400vh] bg-neutral-900 border-t border-white/10" id="work">
                    <div className="sticky top-0 flex items-center overflow-hidden h-screen px-20">

                        <motion.div style={{ x }} className="flex gap-20">
                            {/* TITLE CARD */}
                            <div className="min-w-[400px] md:min-w-[600px] flex flex-col justify-center text-white">
                                <h2 className="text-[8vw] font-bold leading-none uppercase" style={{ fontFamily: '"Anton", sans-serif' }}>Selected <br /><span className="text-[#39ff14]">Work</span></h2>
                                <p className="mt-8 opacity-50 max-w-md">Drag horizontally or scroll vertically to navigate through the selected case studies.</p>
                            </div>

                            {/* PROJECT CARDS */}
                            {projects.map((project, i) => (
                                <div key={i} className="group relative h-[60vh] w-[400px] md:w-[600px] bg-neutral-800 rounded-3xl overflow-hidden border border-white/5 hover:border-[#39ff14]/50 transition-colors duration-500 flex-shrink-0">

                                    {/* Overlay Content */}
                                    <div className="absolute inset-0 z-20 flex flex-col justify-between p-10 bg-gradient-to-t from-black/90 to-transparent opacity-100 hover:opacity-100 transition-opacity">
                                        <div className="flex justify-between items-start">
                                            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-sm font-mono">{`0${i + 1}`}</div>
                                            <span className="px-4 py-1 rounded-full border border-white/10 text-xs uppercase tracking-widest backdrop-blur-md">{project.year}</span>
                                        </div>

                                        <div>
                                            <p className="text-[#39ff14] text-xs font-mono mb-2 uppercase tracking-wider">{project.cat}</p>
                                            <h3 className="text-4xl md:text-5xl font-bold uppercase leading-none">{project.title}</h3>
                                        </div>
                                    </div>

                                    {/* Background Image Placeholder or Gradient */}
                                    <div className={`absolute inset-0 bg-neutral-700 group-hover:bg-[#39ff14]/10 transition-colors duration-500`}>
                                        {/* Add Image component here for real projects */}
                                    </div>
                                </div>
                            ))}

                            {/* END CARD */}
                            <div className="min-w-[400px] flex items-center justify-center">
                                <div className="w-40 h-40 rounded-full border border-white/20 flex items-center justify-center text-white uppercase tracking-widest hover:bg-white hover:text-black transition-all cursor-pointer">
                                    View All
                                </div>
                            </div>

                        </motion.div>
                    </div>
                </section>

                {/* ABOUT / PHILOSOPHY */}
                <section className="min-h-screen flex items-center justify-center p-8 md:p-32 bg-black text-white relative z-20" id="about">
                    {/* Same as before... */}
                    <p className="text-3xl md:text-5xl font-medium leading-tight max-w-4xl text-center">
                        Bridging the gap between <span className="text-blue-500">structural integrity</span> and <span className="text-cyan-400">digital fluency</span>.
                    </p>
                </section>

                {/* PARALLAX PHOTO SECTION */}
                <section className="min-h-screen bg-black text-white p-8 md:p-20 flex flex-col md:flex-row items-center justify-between overflow-hidden relative z-20">
                    {/* Background Graphic revealing behind */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] border border-white/10 rounded-full z-0"></div>

                    <motion.div style={{ y: yText }} className="md:w-1/2 z-10">
                        <h2 className="text-6xl md:text-8xl font-bold mb-8">
                            BEYOND <br /> <span className="text-transparent stroke-text hover:text-[#39ff14] transition-colors duration-500" style={{ WebkitTextStroke: "2px #39ff14" }}>LOGIC</span>
                        </h2>
                        <p className="text-xl md:text-2xl text-gray-400 max-w-md">
                            We don't just write code. We engineer experiences. Precision meets chaos.
                        </p>
                    </motion.div>

                    <motion.div style={{ y: yImage }} className="md:w-[400px] h-[600px] relative z-10 mt-20 md:mt-0">
                        {/* Real Photo with Parallax Reveal */}
                        <div className="w-full h-full border border-[#39ff14]/30 relative overflow-hidden group rounded-lg">
                            {/* Neon Overlay on hover */}
                            <div className="absolute inset-0 bg-[#39ff14] mix-blend-overlay opacity-0 group-hover:opacity-20 transition-opacity duration-500 z-20"></div>

                            <Image
                                src="/hero_portrait.jpg"
                                alt="Kazi Tamim"
                                fill
                                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                            />

                            {/* Decorative corner accents */}
                            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#39ff14] z-20"></div>
                            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#39ff14] z-20"></div>
                        </div>
                    </motion.div>
                </section>

                {/* FOOTER */}
                <section className="h-[50vh] flex flex-col justify-end p-8 md:p-20 bg-[#39ff14] text-black relative z-20">
                    <h2 className="text-[10vw] font-bold leading-none tracking-tighter opacity-80">LET'S TALK</h2>
                </section>

            </div>
        </ReactLenis>
    );
}
