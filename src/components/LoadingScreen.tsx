"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function LoadingScreen() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 3000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {loading && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-secondary overflow-hidden"
                >
                    <div className="grain" />

                    <div className="relative flex flex-col items-center">
                        {/* Circular Logo Container */}
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{
                                scale: [1, 1.05, 1],
                                opacity: 1
                            }}
                            transition={{
                                scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                                opacity: { duration: 1, ease: "easeOut" }
                            }}
                            className="relative w-40 h-40 rounded-full border-2 border-primary/30 bg-zinc-900/50 backdrop-blur-sm shadow-2xl shadow-primary/10 overflow-hidden flex items-center justify-center p-4 aspect-square flex-shrink-0"
                        >
                            <div className="relative w-full h-full rounded-full overflow-hidden">
                                <Image
                                    src="/logo.png"
                                    alt="Atithyam Logo"
                                    fill
                                    className="object-contain"
                                    priority
                                />
                            </div>

                            {/* SVG Line Draw Animation (Circle) */}
                            <svg className="absolute inset-0 w-full h-full -rotate-90">
                                <motion.circle
                                    cx="50%"
                                    cy="50%"
                                    r="48%"
                                    stroke="#CC5500"
                                    strokeWidth="2"
                                    fill="transparent"
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{ duration: 2, ease: "easeInOut" }}
                                />
                            </svg>
                        </motion.div>

                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.5, duration: 0.8 }}
                            className="mt-8 text-center"
                        >
                            <h2 className="text-xl md:text-2xl font-serif tracking-[0.2em] text-white text-center px-4 uppercase">
                                Atithyam Multicuisine Restaurant
                            </h2>
                            <p className="text-primary tracking-[0.3em] text-xs mt-2 uppercase">
                                A Tradition of Taste
                            </p>
                        </motion.div>
                    </div>

                    {/* Background Decorative Elements */}
                    <motion.div
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.1, 0.2, 0.1]
                        }}
                        transition={{ duration: 4, repeat: Infinity }}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px]"
                    />
                </motion.div>
            )}
        </AnimatePresence>
    );
}
