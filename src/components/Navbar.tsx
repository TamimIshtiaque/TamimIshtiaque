"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, Variants } from "framer-motion";
import Button from "@/components/Button";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Work", href: "/work" },
    { name: "Contact", href: "/contact" },
];

const menuVariants: Variants = {
    closed: {
        x: "100%",
        transition: { type: "spring", stiffness: 300, damping: 30 }
    },
    open: {
        x: 0,
        transition: { type: "spring", stiffness: 300, damping: 30 }
    }
};

const linkVariants: Variants = {
    closed: { x: 50, opacity: 0 },
    open: (i: number) => ({
        x: 0,
        opacity: 1,
        transition: { delay: i * 0.1 + 0.2 }
    })
};

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    return (
        <>
            {/* TOP BAR */}
            <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 md:px-12 flex justify-between items-center bg-black/50 backdrop-blur-md border-b border-white/5">
                <Link href="/" className="text-3xl font-bold font-sans tracking-tighter text-white z-60">
                    Kazi<span className="text-[#00FE8C]">.</span>
                </Link>

                <button
                    onClick={() => setIsOpen(true)}
                    className="group flex gap-3 items-center text-white z-50 cursor-pointer"
                >
                    <span className="uppercase text-sm tracking-widest hidden md:block group-hover:text-[#00FE8C] transition-colors">Menu</span>
                    <div className="flex flex-col gap-1.5 items-end">
                        <span className="w-8 h-[2px] bg-white group-hover:bg-[#00FE8C] transition-colors"></span>
                        <span className="w-5 h-[2px] bg-white group-hover:w-8 group-hover:bg-[#00FE8C] transition-all"></span>
                    </div>
                </button>
            </nav>

            {/* SIDE DRAWER */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* BACKDROP */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
                        />

                        {/* DRAWER PANEL */}
                        <motion.div
                            variants={menuVariants}
                            initial="closed"
                            animate="open"
                            exit="closed"
                            className="fixed top-0 right-0 bottom-0 w-full md:w-[600px] bg-[#111] z-50 p-8 md:p-20 flex flex-col justify-between border-l border-white/5 shadow-2xl"
                        >
                            {/* CLOSE BUTTON */}
                            <div className="flex justify-end mb-10">
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="group w-10 h-10 border border-white/10 rounded-full flex items-center justify-center hover:border-[#00FE8C] transition-colors"
                                >
                                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-white group-hover:text-[#00FE8C] transition-colors">
                                        <path d="M1 1L13 13M1 13L13 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                    </svg>
                                </button>
                            </div>

                            {/* NAVIGATION LINKS */}
                            <div className="flex flex-col gap-6">
                                {navLinks.map((link, i) => (
                                    <Link key={link.href} href={link.href} onClick={() => setIsOpen(false)}>
                                        <motion.div
                                            custom={i}
                                            variants={linkVariants}
                                            className="group flex items-center gap-6 text-white overflow-hidden py-2"
                                        >
                                            <span className={`text-sm text-gray-500 font-mono mt-2 group-hover:text-[#00FE8C] transition-colors duration-300 ${pathname === link.href ? 'text-[#00FE8C]' : ''}`}>
                                                0{i + 1}
                                            </span>
                                            <span className={`text-5xl md:text-7xl font-bold transition-all duration-300 group-hover:translate-x-4 group-hover:text-[#00FE8C] ${pathname === link.href ? 'text-[#00FE8C]' : 'text-transparent text-stroke'}`}>
                                                {link.name}
                                            </span>
                                        </motion.div>
                                    </Link>
                                ))}
                            </div>

                            {/* FOOTER INFO */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                                className="flex flex-col gap-6 pt-10 border-t border-white/5"
                            >
                                <div className="flex flex-col gap-2">
                                    <h4 className="text-sm text-gray-500 uppercase tracking-widest">Get in touch</h4>
                                    <a href="mailto:kazitamim02@gmail.com" className="text-xl text-white hover:text-[#00FE8C] transition-colors">kazitamim02@gmail.com</a>
                                    <a href="tel:+8801708967000" className="text-lg text-gray-400 hover:text-white transition-colors">+880 1708 967 000</a>
                                </div>
                                <div className="flex gap-4">
                                    <a href="https://www.linkedin.com/in/kazi-tamim-ishtiaque-b16029285/" target="_blank" className="text-sm text-gray-400 hover:text-white transition-colors border-b border-transparent hover:border-[#00FE8C] pb-0.5">LinkedIn</a>
                                    <a href="https://www.instagram.com/kazi_tamim.01/" target="_blank" className="text-sm text-gray-400 hover:text-white transition-colors border-b border-transparent hover:border-[#00FE8C] pb-0.5">Instagram</a>
                                    <a href="https://wa.me/8801708967000" target="_blank" className="text-sm text-gray-400 hover:text-white transition-colors border-b border-transparent hover:border-[#00FE8C] pb-0.5">WhatsApp</a>
                                </div>
                            </motion.div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
