"use client";

import { motion } from "framer-motion";
import SocialLinks from "@/components/SocialLinks";

export default function Footer() {
    return (
        <footer className="w-full bg-[#1A1A1A] text-white pt-20 pb-10 px-6 md:px-20 mt-20">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12">

                {/* BRAND & CTA */}
                <div className="flex flex-col gap-6 md:w-1/3">
                    <h2 className="text-3xl font-bold">Let's work <br /> <span className="text-[#00FE8C]">together.</span></h2>
                    <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                        Based in Bangladesh, available worldwide. Creating digital experiences that matter.
                    </p>
                    <div className="flex flex-col gap-1">
                        <a href="mailto:kazitamim02@gmail.com" className="text-xl underline decoration-[#00FE8C] hover:text-[#00FE8C] transition-colors">
                            kazitamim02@gmail.com
                        </a>
                        <a href="tel:+8801708967000" className="text-lg text-gray-400 hover:text-white transition-colors">
                            +880 1708 967 000
                        </a>
                    </div>
                </div>

                {/* LINKS */}
                <div className="flex flex-col md:flex-row gap-10 md:gap-24">
                    <div className="flex flex-col gap-4">
                        <h3 className="text-[#00FE8C] text-sm uppercase tracking-wider font-semibold">Sitemap</h3>
                        <a href="/" className="text-gray-400 hover:text-white text-sm hover:underline decoration-[#00FE8C] underline-offset-4 transition-all">Home</a>
                        <a href="/about" className="text-gray-400 hover:text-white text-sm hover:underline decoration-[#00FE8C] underline-offset-4 transition-all">About</a>
                        <a href="/services" className="text-gray-400 hover:text-white text-sm hover:underline decoration-[#00FE8C] underline-offset-4 transition-all">Services</a>
                        <a href="/work" className="text-gray-400 hover:text-white text-sm hover:underline decoration-[#00FE8C] underline-offset-4 transition-all">Works</a>
                    </div>

                    <div className="flex flex-col gap-4">
                        <h3 className="text-[#00FE8C] text-sm uppercase tracking-wider font-semibold mb-2">Socials</h3>
                        <SocialLinks iconSize="24px" className="gap-4" />
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
                <p>© 2025 Kazi Tamim Ishtiaque. All rights reserved.</p>
                <p>Designed inspired by Behance.</p>
            </div>
        </footer>
    );
}
