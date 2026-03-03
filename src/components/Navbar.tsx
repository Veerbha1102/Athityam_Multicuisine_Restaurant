"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, ShoppingCart } from "lucide-react";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Home", href: "#" },
        { name: "Menu", href: "#menu" },
        { name: "Reservation", href: "#reservation" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "py-2 bg-secondary/80 backdrop-blur-xl border-b border-white/10" : "py-6 bg-transparent"
                }`}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <motion.div
                        initial={{ rotate: -10, scale: 0.9, opacity: 0 }}
                        animate={{ rotate: 0, scale: 1, opacity: 1 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className="relative w-12 h-12 rounded-full border border-primary/50 bg-zinc-900/50 flex items-center justify-center p-1.5 overflow-hidden flex-shrink-0 aspect-square shadow-lg shadow-black/20"
                    >
                        <div className="relative w-full h-full rounded-full overflow-hidden">
                            <Image src="/logo.png" alt="Logo" fill className="object-contain" />
                        </div>
                    </motion.div>
                    <span className="text-xl font-serif tracking-wider font-bold text-white hidden lg:block uppercase">
                        Atithyam Multicuisine Restaurant
                    </span>
                </div>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-10">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm uppercase tracking-[0.2em] font-medium text-zinc-400 hover:text-primary transition-colors duration-300"
                        >
                            {link.name}
                        </a>
                    ))}
                    <motion.a
                        href="https://wa.me/917411247178"
                        target="_blank"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-full text-xs uppercase tracking-widest font-bold hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20 cursor-pointer"
                    >
                        Order Now
                    </motion.a>
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden flex items-center gap-4">
                    <button className="text-zinc-400 p-2">
                        <ShoppingCart size={20} />
                    </button>
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="text-white p-1"
                    >
                        {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-zinc-900 border-b border-white/10 overflow-hidden"
                    >
                        <div className="flex flex-col p-8 gap-6">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="text-lg uppercase tracking-[0.2em] font-medium text-zinc-300"
                                >
                                    {link.name}
                                </a>
                            ))}
                            <a
                                href="https://wa.me/917411247178"
                                target="_blank"
                                className="w-full py-4 bg-primary text-white rounded-xl text-sm uppercase tracking-widest font-bold mt-4 text-center"
                            >
                                Order Online
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}

// Add AnimatePresence import fix
import { AnimatePresence } from "framer-motion";
