"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";

const MENU_CATEGORIES = [
    { id: "soups", name: "Soups" },
    { id: "starters", name: "Starters" },
    { id: "tandoor", name: "Tandoori & Grill" },
    { id: "mainCourse", name: "Main Course" },
    { id: "riceNoodles", name: "Rice & Noodles" },
    { id: "rotis", name: "Rotis & Breads" },
    { id: "extras", name: "Meals & More" },
];

const MENU_ITEMS = {
    soups: [
        { name: "Cream Of Mushroom Soup", price: "₹111.43", desc: "Creamy mushroom broth with herbs." },
        { name: "Veg Hot & Sour Soup", price: "₹111.43", desc: "Spiced sour vegetable broth." },
        { name: "Veg Lemon Coriander Soup", price: "₹111.43", desc: "Zesty lemon and fresh coriander soup." },
        { name: "Veg Manchow Soup", price: "₹111.43", desc: "Classic Indo-Chinese thick soup with fried noodles." },
        { name: "Chicken Hot & Sour Soup", price: "₹160.95", desc: "Spicy and tangy chicken soup." },
        { name: "Chicken Manchow Soup", price: "₹171.43", desc: "Dense chicken soup with crispy noodles." },
        { name: "Cream Of Chicken Italian Soup", price: "₹198.10", desc: "Rich Italian-style creamy chicken soup." },
    ],
    starters: [
        { name: "Paneer Tikka", price: "₹297.14", desc: "Cottage cheese marinated in tandoori spices." },
        { name: "Gobi Manchurian", price: "₹198.10", desc: "Crispy cauliflower in soy-garlic glaze." },
        { name: "Hara Bhara Kabab", price: "₹222.86", desc: "Spinach and green pea patties." },
        { name: "Honey Paneer Chilly", price: "₹272.38", desc: "Sweet and spicy paneer cubes." },
        { name: "Baby Corn Chilly", price: "₹247.62", desc: "Crisp baby corn tossed with peppers." },
        { name: "Chicken Ghee Roast", price: "₹371.43", desc: "Spicy coastal Karnataka specialty chicken." },
        { name: "Dragon Chicken", price: "₹247.62", desc: "Sweet and spicy crispy chicken strips." },
        { name: "Gunfur Chicken", price: "₹272.38", desc: "Spicy Andhra-style chicken starter." },
        { name: "Mutton Ghee Roast", price: "₹396.19", desc: "Slow-roasted mutton in aromatic ghee spices." },
        { name: "Egg Chilli", price: "₹173.33", desc: "Boiled eggs tossed in spicy chili sauce." },
    ],
    tandoor: [
        { name: "Tandoori Chicken", price: "₹594.29", desc: "Classic whole chicken roasted in clay oven." },
        { name: "Chicken Sheek Kabab", price: "₹495.24", desc: "Minced chicken skewers cooked in tandoor." },
        { name: "Mutton Sheek Kabab", price: "₹742.86", desc: "Succulent minced mutton skewers." },
        { name: "Non Veg Platter", price: "₹1,236.19", desc: "Half Tandoori Chicken + Seekh Kabab + Mutton Fry + Prawns Ghee Roast." },
        { name: "Veg Platter", price: "₹865.71", desc: "Assorted veg tandoori specialties." },
        { name: "Grill Chicken", price: "₹309.52", desc: "Flame-grilled succulent chicken." },
    ],
    mainCourse: [
        { name: "Paneer Tikka Masala", price: "₹346.67", desc: "Grilled paneer in rich tomato gravy." },
        { name: "Malai Kofta", price: "₹346.67", desc: "Soft dumplings in a creamy white gravy." },
        { name: "Dal Tadka", price: "₹185.71", desc: "Classic yellow lentils tempered with spices." },
        { name: "Butter Chicken (Boneless)", price: "₹433.33", desc: "Velvety butter gravy with tender chicken." },
        { name: "Mutton Chukka", price: "₹359.05", desc: "Semi-dry spiced mutton traditional dish." },
        { name: "Nelluru Chepala Pulusu", price: "₹309.52", desc: "Andhra-style spicy fish curry." },
    ],
    riceNoodles: [
        { name: "Chicken Biryani", price: "₹286.00", desc: "Fragrant basmati rice with spiced chicken." },
        { name: "Mutton Biryani", price: "₹364.00", desc: "Slow-cooked mutton with aromatic rice." },
        { name: "Jeera Rice", price: "₹222.86", desc: "Basmati rice tempered with cumin seeds." },
        { name: "Chicken Fried Rice", price: "₹222.86", desc: "Wok-tossed rice with chicken and egg." },
        { name: "Shezwan Paneer Fried Noodles", price: "₹247.62", desc: "Spicy noodles with paneer and veggies." },
    ],
    rotis: [
        { name: "Butter Naan", price: "₹99.05", desc: "Leavened thick bread with butter glaze." },
        { name: "Garlic Naan", price: "₹99.05", desc: "Naan topped with minced garlic and herbs." },
        { name: "Cheese Naan", price: "₹173.33", desc: "Stuffed naan with melting cheese." },
        { name: "Butter Kulcha", price: "₹86.67", desc: "Soft Punjabi bread with butter." },
        { name: "Tandoori Roti", price: "₹37.14", desc: "Traditional whole wheat clay oven bread." },
    ],
    extras: [
        { name: "Full Veg Meals", price: "₹198.10", desc: "Complete South Indian style platter." },
        { name: "French Fries", price: "₹173.33", desc: "Classic salted potato fries." },
        { name: "Lemon Soda", price: "₹74.29", desc: "Refreshing sweet and salty soda." },
        { name: "Smilleys", price: "₹176.19", desc: "Crispy potato smiles for kids." },
    ],
};

export default function Menu() {
    const [activeTab, setActiveTab] = useState("soups");

    return (
        <div className="w-full">
            {/* Tabs */}
            <div className="flex overflow-x-auto no-scrollbar justify-start md:justify-center gap-4 mb-16 pb-4">
                {MENU_CATEGORIES.map((category) => (
                    <button
                        key={category.id}
                        onClick={() => setActiveTab(category.id)}
                        className={`px-8 py-3 rounded-full text-[10px] md:text-sm font-bold tracking-widest uppercase transition-all duration-300 whitespace-nowrap ${activeTab === category.id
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
