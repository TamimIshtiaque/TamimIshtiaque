"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function NotFound() {
    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-6 relative overflow-hidden">

            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#00FE8C] rounded-full blur-[150px] opacity-10 pointer-events-none"></div>

            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                <h1 className="text-[12rem] md:text-[20rem] font-bold leading-none text-transparent text-stroke tracking-tighter opacity-20 select-none">
                    404
                </h1>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-6 w-full"
            >
                <h2 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">
                    Page Not Found
                </h2>
                <p className="text-gray-400 max-w-md text-lg">
                    The page you are looking for doesn't exist or has been moved.
                </p>

                <Link
                    href="/"
                    className="px-8 py-3 bg-[#00FE8C] text-black font-bold rounded hover:bg-white hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(0,254,140,0.4)] hover:shadow-[0_0_40px_rgba(0,254,140,0.6)]"
                >
                    Back to Home
                </Link>
            </motion.div>

        </div>
    );
}
