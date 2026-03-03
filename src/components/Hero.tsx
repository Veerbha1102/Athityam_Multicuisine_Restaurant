"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useRef, useState, useEffect } from "react";

const HERO_IMAGES = [
    "/hero-1.png", "/hero-2.png", "/hero-3.png", "/hero-4.png", "/hero-5.png",
    "/hero-6.png", "/hero-7.png", "/hero-8.png", "/hero-9.png", "/hero-10.png"
];

export default function Hero() {
    const [currentImg, setCurrentImg] = useState(0);
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
    const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentImg((prev) => (prev + 1) % HERO_IMAGES.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section ref={containerRef} className="relative h-[100svh] w-full overflow-hidden flex items-center">
            <motion.div style={{ opacity }} className="absolute inset-0 z-0">
                <AnimatePresence mode="popLayout">
                    <motion.div
                        key={currentImg}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 2 }}
                        style={{ scale }}
                        className="absolute inset-0"
                    >
                        <Image
                            src={HERO_IMAGES[currentImg]}
                            alt="Atithyam Multicuisine Experience"
                            fill
                            className="object-cover brightness-[0.35]"
                            priority
                        />
                    </motion.div>
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-secondary via-transparent to-black/40" />
            </motion.div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-4xl">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-primary font-bold tracking-[0.4em] mb-4 text-xs md:text-sm uppercase"
                    >
                        Welcome to Atithyam Multicuisine Restaurant
                    </motion.p>

                    <h1 className="text-4xl md:text-7xl font-serif leading-tight mb-8">
                        <motion.span
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="block"
                        >
                            Atithyam
                        </motion.span>
                        <motion.span
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            className="block text-gradient italic"
                        >
                            Multicuisine Restaurant
                        </motion.span>
                    </h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.8 }}
                        className="text-zinc-400 text-lg md:text-xl max-w-xl mb-10 leading-relaxed"
                    >
                        Authentic Multicuisine Excellence in the heart of North Bengaluru.
                        From the clay ovens of Punjab to the woks of Canton.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 1 }}
                        className="flex flex-wrap gap-4"
                    >
                        <a
                            href="#menu"
                            className="px-10 py-4 bg-primary text-white rounded-full font-bold uppercase tracking-widest text-xs hover:bg-primary-dark transition-all shadow-xl shadow-primary/30 flex items-center justify-center"
                        >
                            Explore Menu
                        </a>
                        <a
                            href="#reservation"
                            className="px-10 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full font-bold uppercase tracking-widest text-xs hover:bg-white/20 transition-all flex items-center justify-center"
                        >
                            Book a Table
                        </a>
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent" />
                <span className="text-[10px] tracking-[0.3em] uppercase text-zinc-500">Scroll</span>
            </motion.div>
        </section>
    );
}
