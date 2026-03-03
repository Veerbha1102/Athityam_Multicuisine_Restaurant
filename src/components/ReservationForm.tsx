"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Send, Calendar, Users, Clock } from "lucide-react";

export default function ReservationForm() {
    const [formData, setFormData] = useState({
        name: "",
        date: "",
        time: "",
        guests: "2",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const message = `Hi Atithyam! I'd like to book a table for ${formData.guests} people on ${formData.date} at ${formData.time}. Name: ${formData.name}`;
        const whatsappUrl = `https://wa.me/917411247178?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, "_blank");
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="p-8 md:p-12 rounded-3xl bg-zinc-900/80 backdrop-blur-xl border border-white/10 shadow-2xl"
        >
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-zinc-500 font-bold ml-1">Your Name</label>
                    <input
                        required
                        type="text"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-primary transition-colors"
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-zinc-500 font-bold ml-1">Date</label>
                    <div className="relative">
                        <Calendar className="absolute left-6 top-1/2 -translate-y-1/2 text-primary" size={20} />
                        <input
                            required
                            type="date"
                            value={formData.date}
                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 rounded-xl pl-16 pr-6 py-4 text-white focus:outline-none focus:border-primary transition-colors appearance-none"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-zinc-500 font-bold ml-1">Time</label>
                    <div className="relative">
                        <Clock className="absolute left-6 top-1/2 -translate-y-1/2 text-primary" size={20} />
                        <input
                            required
                            type="time"
                            value={formData.time}
                            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 rounded-xl pl-16 pr-6 py-4 text-white focus:outline-none focus:border-primary transition-colors appearance-none"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-zinc-500 font-bold ml-1">Guests</label>
                    <div className="relative">
                        <Users className="absolute left-6 top-1/2 -translate-y-1/2 text-primary" size={20} />
                        <select
                            value={formData.guests}
                            onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 rounded-xl pl-16 pr-6 py-4 text-white focus:outline-none focus:border-primary transition-colors appearance-none"
                        >
                            {[1, 2, 3, 4, 5, 6, 8, 10].map((num) => (
                                <option key={num} value={num} className="bg-zinc-900">
                                    {num} People
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="md:col-span-2 pt-4">
                    <button
                        type="submit"
                        className="w-full py-5 bg-gradient-to-r from-primary to-orange-600 text-white rounded-xl font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-primary/20"
                    >
                        Confirm via WhatsApp <Send size={20} />
                    </button>
                </div>
            </form>
        </motion.div>
    );
}
