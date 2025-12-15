"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface ButtonProps {
    children: React.ReactNode;
    onClick?: () => void;
    href?: string;
    variant?: "primary" | "secondary";
    className?: string;
    disabled?: boolean;
}

export default function Button({ children, onClick, href, variant = "primary", className = "", disabled }: ButtonProps) {
    const baseStyle = "px-8 py-3 font-semibold tracking-wide text-sm transition-all duration-300 inline-block rounded-full";
    const styles = {
        primary: "bg-[#00FE8C] text-black hover:bg-white hover:text-black hover:shadow-[0_0_20px_rgba(0,254,140,0.4)] disabled:opacity-50 disabled:cursor-not-allowed",
        secondary: "border border-white text-white hover:bg-white hover:text-black disabled:opacity-50 disabled:cursor-not-allowed",
    };

    const content = (
        <motion.button
            whileHover={disabled ? {} : { scale: 1.05 }}
            whileTap={disabled ? {} : { scale: 0.95 }}
            className={`${baseStyle} ${styles[variant]} ${className}`}
            onClick={onClick}
            disabled={disabled}
        >
            {children}
        </motion.button>
    );

    if (href && !disabled) {
        return <Link href={href}>{content}</Link>;
    }

    return content;
}
