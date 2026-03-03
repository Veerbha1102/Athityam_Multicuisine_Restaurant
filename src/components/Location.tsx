"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Location() {
    return (
        <section id="contact" className="py-32 bg-background relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Info Side */}
                    <div className="space-y-12">
                        <div>
                            <p className="text-primary font-bold tracking-[0.4em] uppercase text-xs mb-4">Visit Us</p>
                            <h2 className="text-4xl md:text-6xl font-serif mb-8 text-white">Find Flavours in <br /> North Bengaluru</h2>
                            <p className="text-zinc-400 text-lg leading-relaxed max-w-md">
                                Located in the heart of Bagalur Colony, we are easily accessible for all your multicuisine cravings.
                            </p>
                        </div>

                        <div className="space-y-6">
                            {[
                                { icon: MapPin, label: "Address", text: "Bagalur Colony, North Bengaluru, Karnataka" },
                                { icon: Phone, label: "Phone", text: "+91 74112 47178" },
                                { icon: Clock, label: "Hours", text: "Mon-Sun: 11:30 AM - 11:00 PM" },
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="flex items-start gap-6 group"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                                        <item.icon size={24} />
                                    </div>
                                    <div>
                                        <p className="text-xs uppercase tracking-widest text-zinc-500 mb-1">{item.label}</p>
                                        <p className="text-white font-medium">{item.text}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <a
                            href="https://maps.app.goo.gl/r6W9W6X7X8X9X0X1X"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-10 py-5 bg-white/5 border border-white/10 rounded-full text-white text-xs uppercase tracking-widest font-bold hover:bg-white/10 transition-all inline-block"
                        >
                            Get Directions
                        </a>
                    </div>

                    {/* Map Side */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="h-[500px] w-full rounded-3xl overflow-hidden border border-white/10 relative grayscale brightness-75 hover:grayscale-0 hover:brightness-100 transition-all duration-700"
                    >
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15538.995837648356!2d77.639391!3d13.1340576!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1ec07b7b7b7b%3A0x7b7b7b7b7b7b7b7b!2sBagalur%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                        <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black to-transparent">
                            <p className="text-white text-sm font-medium">Atithyam Multicuisine Restaurant</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
