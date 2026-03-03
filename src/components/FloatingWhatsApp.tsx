"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export default function FloatingWhatsApp() {
    return (
        <motion.a
            href="https://wa.me/917411247178"
            target="_blank"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.1, rotate: 10 }}
            whileTap={{ scale: 0.9 }}
            className="fixed bottom-8 right-8 z-[60] w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl cursor-pointer"
        >
            <MessageCircle size={32} fill="white" />
            <span className="absolute -top-2 -right-2 bg-primary text-[10px] font-bold px-2 py-1 rounded-full animate-bounce">
                ORDER
            </span>
        </motion.a>
    );
}
