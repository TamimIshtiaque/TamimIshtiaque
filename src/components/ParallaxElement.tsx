"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";

interface ParallaxProps {
    children: React.ReactNode;
    speed?: number; // 0 = normal, positive = slower (lag), negative = faster (lead)
    className?: string;
}

export default function ParallaxElement({ children, speed = 0.5, className = "" }: ParallaxProps) {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });

    // Calculate the y-offset based on speed.
    // We map the viewport traversal (0 to 1) to a pixel offset.
    const y = useTransform(scrollYProgress, [0, 1], [0, speed * 200]);

    // Add some physics for smoothness
    const physicsY = useSpring(y, { stiffness: 100, damping: 30 });

    return (
        <div ref={ref} className={className}>
            <motion.div style={{ y: physicsY }}>
                {children}
            </motion.div>
        </div>
    );
}
