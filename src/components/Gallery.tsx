"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const GALLERY_IMAGES = [
    { src: "/gallery-south.png", alt: "South Indian Specialties", title: "Authentic South", size: "large" },
    { src: "/gallery-chinese.png", alt: "Indo-Chinese Spread", title: "Wok Wonders", size: "small" },
    { src: "/gallery-tandoor.png", alt: "Tandoori Platters", title: "Smoky Delights", size: "small" },
    { src: "/gallery-interior.png", alt: "Atithyam Ambience", title: "Pure Elegance", size: "medium" },
    { src: "/gallery-dessert.png", alt: "Signature Desserts", title: "Sweet Tradition", size: "small" },
    { src: "/gallery-beverage.png", alt: "Mango Lassi", title: "Cooling Nectar", size: "small" },
    { src: "/gallery-kofta.png", alt: "Malai Kofta", title: "Creamy Classics", size: "medium" },
    { src: "/gallery-lollipop.png", alt: "Chicken Lollipop", title: "Crispy Bites", size: "small" },
];

export default function Gallery() {
    return (
        <section className="py-32 bg-secondary/50 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col items-center mb-20 text-center">
                    <p className="text-primary font-bold tracking-[0.4em] uppercase text-xs mb-4">Visual Feast</p>
                    <h2 className="text-4xl md:text-6xl font-serif text-white mb-6">A Tradition in Pixels</h2>
                    <p className="text-zinc-500 max-w-lg">Every dish is a masterpiece, every corner a story. Glimpse into the soul of Atithyam.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-3 gap-6 h-full md:h-[1200px]">
                    {GALLERY_IMAGES.map((img, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: idx * 0.1 }}
                            className={`relative group overflow-hidden rounded-3xl border border-white/5 ${img.size === "large" ? "md:col-span-2 md:row-span-2" :
                                img.size === "medium" ? "md:col-span-2 md:row-span-1" :
                                    "md:col-span-2 md:row-span-1"
                                }`}
                        >
                            <Image
                                src={img.src}
                                alt={img.alt}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[20%] group-hover:grayscale-0"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                <div className="absolute bottom-8 left-8">
                                    <p className="text-primary text-xs tracking-widest uppercase font-bold mb-2">{img.title}</p>
                                    <h3 className="text-2xl font-serif text-white">{img.alt}</h3>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
            <div className="grain" />
        </section>
    );
}
