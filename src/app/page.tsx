"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Button from "@/components/Button";
import { useRef } from "react";

const skills = ["UI/UX Design", "Web Development", "Branding", "Motion Graphics", "React Next.js", "Figma", "Three.js"];

export default function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <div ref={containerRef} className="relative min-h-screen overflow-hidden">

      {/* Background is now handled globally in layout.tsx */}

      <div className="relative z-10 flex flex-col gap-16 md:gap-32 pb-20 overflow-x-hidden pt-10">

        {/* HERO SECTION */}
        <section className="px-6 md:px-12 flex flex-col md:flex-row items-center justify-between min-h-[60vh] md:min-h-[70vh] relative">
          <div className="flex flex-col gap-6 max-w-2xl z-20 mt-10 md:mt-0">
            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-5xl md:text-8xl font-bold leading-tight"
            >
              Hello, I&apos;m <br />
              <span className="text-[#00FE8C]">Kazi Tamim.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-lg md:text-xl text-gray-300 max-w-lg"
            >
              A passionate UI/UX Designer & Web Developer based in Bangladesh. I create digital products that are functional and beautiful.
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex gap-4 mt-4"
            >
              <Button href="/contact">Let&apos;s Talk</Button>
              <Button href="/work" variant="secondary">View Work</Button>
            </motion.div>
          </div>

          {/* HERO IMAGE + PARALLAX ICONS (Subtle Strokes) */}
          <div className="relative w-full md:w-[450px] mt-16 md:mt-0 perspective-1000">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative w-full h-[400px] md:h-[600px] z-20"
            >
              <div className="absolute inset-0 bg-[#00FE8C] rounded-full blur-[80px] opacity-20 transform -translate-y-10"></div>
              <img src="https://raw.githubusercontent.com/TamimIshtiaque/app-image/main/Gemini_Generated_Image_tv5gbdtv5gbdtv5gxfgb.jpg" alt="AI Generated Portrait" className="relative w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 rounded-2xl border border-white/10 shadow-2xl" />

              {/* OVERLAPPING CARD (Bottom) */}
              <motion.div
                style={{ y: useTransform(scrollYProgress, [0, 1], [0, -50]) }}
                className="absolute -bottom-6 -left-6 md:-bottom-10 md:-left-10 bg-[#1A1A1A]/90 backdrop-blur-md p-4 md:p-6 rounded-xl border border-white/10 shadow-xl z-30 hidden md:block"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 border border-[#00FE8C] rounded-full flex items-center justify-center text-[#00FE8C] font-bold text-sm">10+</div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider">Years of</p>
                    <p className="text-white font-bold">Experience</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* FLOATING ICONS (Parallax - SVG Strokes) */}
            <motion.div
              style={{ y: useTransform(scrollYProgress, [0, 1], [0, -100]) }}
              className="absolute top-20 -right-12 z-10 hidden md:block opacity-60 hover:opacity-100 transition-opacity"
            >
              {/* Circle/Atom Icon Stroke */}
              <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#00FE8C" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(45 12 12)"></ellipse>
                <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-45 12 12)"></ellipse>
              </svg>
            </motion.div>

            <motion.div
              style={{ y: useTransform(scrollYProgress, [0, 1], [0, -30]) }}
              className="absolute bottom-40 -left-16 z-30 hidden md:block opacity-60 hover:opacity-100 transition-opacity"
            >
              {/* Paint Icon Stroke */}
              <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 19l7-7 3 3-7 7-3-3z"></path>
                <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path>
                <path d="M2 2l7.586 7.586"></path>
                <circle cx="11" cy="11" r="2"></circle>
              </svg>
            </motion.div>

            {/* Badge Stroke */}
            <motion.div
              style={{ y: useTransform(scrollYProgress, [0, 1], [0, -150]) }}
              className="absolute -top-10 left-10 py-1 px-4 border border-white/20 text-white/60 text-sm font-light rounded-full z-10 hidden md:block rotate-[-5deg] backdrop-blur-sm"
            >
              Creative
            </motion.div>

            {/* SCROLL INDICATOR (New) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, y: [0, 10, 0] }}
              transition={{ delay: 2, duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-[-60px] left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center gap-2 md:hidden"
            >
              <div className="w-[1px] h-8 bg-gradient-to-b from-[#00FE8C] to-transparent"></div>
            </motion.div>
          </div>
        </section>

        {/* SKILLS MARQUEE - Balanced Solid */}
        <section className="w-full bg-[#00FE8C] py-4 md:py-6 rotate-[-1deg] overflow-hidden shadow-[0_0_25px_rgba(0,254,140,0.2)]">
          <motion.div
            animate={{ x: [0, -1000] }}
            transition={{ repeat: Infinity, duration: 35, ease: "linear" }}
            className="flex gap-8 md:gap-12 whitespace-nowrap"
          >
            {[...skills, ...skills, ...skills, ...skills, ...skills].map((skill, i) => (
              <span key={i} className="text-2xl md:text-4xl font-bold text-black uppercase tracking-wider">
                {skill}
              </span>
            ))}
          </motion.div>
        </section>

        {/* SELECTED WORKS */}
        <section className="px-6 md:px-12 flex flex-col gap-10 md:gap-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div className="flex flex-col gap-2">
              <h3 className="text-[#00FE8C] text-sm uppercase tracking-wider">Portfolio</h3>
              <h2 className="text-3xl md:text-4xl font-bold">Selected Works</h2>
            </div>
            <Button href="/work" variant="secondary" className="hidden md:block">All Projects</Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {/* PROJECT 1 */}
            <div className="group cursor-pointer">
              <div className="overflow-hidden rounded-xl mb-4 border border-white/5 relative">
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-[#00FE8C]/20 opacity-0 group-hover:opacity-100 transition-opacity z-10"></div>
                <img src="https://placehold.co/800x600/111/FFF?text=Project+One" alt="Project 1" className="w-full h-auto transform group-hover:scale-105 transition-transform duration-500" />
              </div>
              <h3 className="text-2xl font-bold group-hover:text-[#00FE8C] transition-colors">E-Commerce App</h3>
              <p className="text-gray-400">UI/UX Design • Development</p>
            </div>

            {/* PROJECT 2 */}
            <div className="group cursor-pointer md:mt-20">
              <div className="overflow-hidden rounded-xl mb-4 border border-white/5 relative">
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-[#00FE8C]/20 opacity-0 group-hover:opacity-100 transition-opacity z-10"></div>
                <img src="https://placehold.co/800x600/111/FFF?text=Project+Two" alt="Project 2" className="w-full h-auto transform group-hover:scale-105 transition-transform duration-500" />
              </div>
              <h3 className="text-2xl font-bold group-hover:text-[#00FE8C] transition-colors">Fintech Dashboard</h3>
              <p className="text-gray-400">Product Design</p>
            </div>
          </div>
          <Button href="/work" variant="secondary" className="md:hidden w-full text-center">All Projects</Button>
        </section>

        {/* SERVICES PREVIEW */}
        <section className="px-6 md:px-12 flex flex-col gap-10">
          {/* Heading Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#1A1A1A]/50 backdrop-blur-md border border-white/5 p-6 md:p-12 rounded-3xl flex flex-col md:flex-row justify-between items-end gap-6"
          >
            <div className="flex flex-col gap-2">
              <h3 className="text-[#00FE8C] text-sm uppercase tracking-wider">Expertise</h3>
              <h2 className="text-3xl md:text-5xl font-bold">My Services</h2>
            </div>
            <p className="text-gray-400 max-w-md text-left md:text-left">
              I help brands stand out in the digital era. Together we will set the new status quo. No nonsense, always on the cutting edge.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="transition-all hover:-translate-y-2 group p-6 rounded-2xl hover:bg-white/5">
              <div className="w-12 h-12 bg-[#00FE8C] rounded-full mb-6 flex items-center justify-center text-black font-bold text-xl group-hover:scale-110 transition-transform">01</div>
              <h3 className="text-2xl font-bold mb-4">UI/UX Design</h3>
              <p className="text-gray-400 leading-relaxed">Creating intuitive and visually appealing interfaces that solve user problems effectively.</p>
            </div>
            <div className="transition-all hover:-translate-y-2 group p-6 rounded-2xl hover:bg-white/5">
              <div className="w-12 h-12 bg-[#00FE8C] rounded-full mb-6 flex items-center justify-center text-black font-bold text-xl group-hover:scale-110 transition-transform">02</div>
              <h3 className="text-2xl font-bold mb-4">Web Development</h3>
              <p className="text-gray-400 leading-relaxed">Building accessible, responsive, and performant interactions for the web.</p>
            </div>
            <div className="transition-all hover:-translate-y-2 group p-6 rounded-2xl hover:bg-white/5">
              <div className="w-12 h-12 bg-[#00FE8C] rounded-full mb-6 flex items-center justify-center text-black font-bold text-xl group-hover:scale-110 transition-transform">03</div>
              <h3 className="text-2xl font-bold mb-4">Branding</h3>
              <p className="text-gray-400 leading-relaxed">Developing unique brand identities that resonate with your target audience.</p>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
