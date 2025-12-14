"use client";

import { motion } from "framer-motion";

interface ButtonProps {
    children: React.ReactNode;
    onClick?: () => void;
    href?: string;
    variant?: "primary" | "secondary";
    className?: string;
}

export default function Button({ children, onClick, href, variant = "primary", className = "" }: ButtonProps) {
    const baseStyle = "px-8 py-3 font-semibold tracking-wide text-sm transition-all duration-300 inline-block";
    const styles = {
        primary: "bg-white text-black hover:bg-[#00FE8C] hover:text-black",
        secondary: "border border-white text-white hover:bg-white hover:text-black",
    };

    const content = (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`${baseStyle} ${styles[variant]} ${className}`}
            onClick={onClick}
        >
            {children}
        </motion.button>
    );

    if (href) {
        return <a href={href}>{content}</a>;
    }

    return content;
}
