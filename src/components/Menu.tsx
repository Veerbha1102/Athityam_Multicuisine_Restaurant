"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";

const MENU_CATEGORIES = [
    { id: "indian", name: "North Indian & Tandoori" },
    { id: "chinese", name: "Indo-Chinese" },
    { id: "specials", name: "South Indian Specialities" },
];

const MENU_ITEMS = {
    indian: [
        { name: "Paneer Tikka Masala", price: "₹280", desc: "Char-grilled paneer in a rich creamy tomato gravy." },
        { name: "Dal Makhani", price: "₹240", desc: "Black lentils slow-cooked overnight with butter and cream." },
        { name: "Butter Chicken", price: "₹360", desc: "Tandoori chicken pulled and cooked in a velvety makhani sauce." },
        { name: "Garlic Naan", price: "₹60", desc: "Leavened bread topped with fresh garlic and cilantro." },
        { name: "Mutton Rogan Josh", price: "₹420", desc: "Tender lamb cooked with Kashmiri red chilies and spices." },
        { name: "Chicken Biryani", price: "₹320", desc: "Fragrant basmati rice layered with spiced chicken and herbs." },
    ],
    chinese: [
        { name: "Schezwan Hakka Noodles", price: "₹220", desc: "Wok-tossed noodles with spicy Schezwan sauce." },
        { name: "Gobi Manchurian Dry", price: "₹180", desc: "Crispy cauliflower florets tossed in soy-garlic sauce." },
        { name: "Chilli Chicken", price: "₹280", desc: "Deep-fried chicken chunks tossed with peppers and green chillies." },
        { name: "Fried Rice", price: "₹210", desc: "Classic wok-tossed rice with vegetables or egg/chicken." },
    ],
    specials: [
        { name: "Masala Dosa", price: "₹120", desc: "Crispy rice crepe filled with tempered potato mash." },
        { name: "Ghee Roast Dosa", price: "₹150", desc: "Classic dosa roasted to perfection with pure desi ghee." },
        { name: "Idli Sambar", price: "₹80", desc: "Steamed rice cakes served with aromatic lentil stew." },
        { name: "Vada (2 pcs)", price: "₹90", desc: "Crispy lentil donuts served with coconut chutney." },
    ],
};

export default function Menu() {
    const [activeTab, setActiveTab] = useState("indian");

    return (
        <div className="w-full">
            {/* Tabs */}
            <div className="flex flex-wrap justify-center gap-4 mb-16">
                {MENU_CATEGORIES.map((category) => (
                    <button
                        key={category.id}
                        onClick={() => setActiveTab(category.id)}
                        className={`px-8 py-3 rounded-full text-sm font-bold tracking-widest uppercase transition-all duration-300 ${activeTab === category.id
                            ? "bg-primary text-white shadow-lg shadow-primary/30"
                            : "bg-white/5 text-zinc-400 hover:bg-white/10"
                            }`}
                    >
                        {category.name}
                    </button>
                ))}
            </div>

            {/* Grid */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {MENU_ITEMS[activeTab as keyof typeof MENU_ITEMS].map((item, index) => (
                        <motion.div
                            key={item.name}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="group p-6 rounded-2xl bg-zinc-900/50 border border-white/5 hover:border-primary/30 transition-all duration-500"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-xl font-serif text-white group-hover:text-primary transition-colors">
                                    {item.name}
                                </h3>
                                <span className="text-primary font-bold">{item.price}</span>
                            </div>
                            <p className="text-zinc-500 text-sm leading-relaxed">
                                {item.desc}
                            </p>
                            <div className="mt-6 pt-6 border-t border-white/5 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <a
                                    href={`https://wa.me/917411247178?text=${encodeURIComponent(`Hi Atithyam Multicuisine Restaurant! I'd like to order ${item.name} (${item.price}).`)}`}
                                    target="_blank"
                                    className="text-[10px] uppercase tracking-widest font-bold text-primary hover:text-white transition-colors"
                                >
                                    Order Now
                                </a>
                                <div className="w-2 h-2 rounded-full bg-primary" />
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
