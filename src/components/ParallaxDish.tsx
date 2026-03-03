"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

interface ParallaxDishProps {
    src: string;
    alt: string;
    className?: string;
    speed?: number;
}

export default function ParallaxDish({ src, alt, className = "", speed = 1 }: ParallaxDishProps) {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], [150 * speed, -150 * speed]);
    const rotate = useTransform(scrollYProgress, [0, 1], [0, 45 * speed]);

    return (
        <motion.div
            ref={ref}
            style={{ y, rotate }}
            className={`relative pointer-events-none drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)] ${className}`}
        >
            <div className="relative aspect-square w-full">
                <Image src={src} alt={alt} fill className="object-contain" />
            </div>

            {/* Glow Effect */}
            <div className="absolute inset-0 bg-primary/20 blur-[60px] rounded-full scale-75 -z-10" />
        </motion.div>
    );
}
