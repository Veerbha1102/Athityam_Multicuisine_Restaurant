"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LoadingScreen from "@/components/LoadingScreen";
import ParallaxDish from "@/components/ParallaxDish";
import Menu from "@/components/Menu";
import ReservationForm from "@/components/ReservationForm";
import Location from "@/components/Location";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Gallery from "@/components/Gallery";
import Image from "next/image";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <LoadingScreen />
      <Navbar />
      <FloatingWhatsApp />

      <Hero />

      {/* Decorative Parallax Section 1 */}
      <section className="relative py-20 flex items-center justify-center overflow-hidden bg-secondary">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center relative z-10 gap-12">
          <ParallaxDish
            src="/tandoori-parallax.png"
            alt="Tandoori Platter"
            className="w-64 h-64 md:w-80 md:h-80"
            speed={0.5}
          />
          <div className="text-center md:text-left max-w-lg">
            <p className="text-primary font-bold tracking-widest uppercase text-xs mb-4">The Tandoor Secret</p>
            <h2 className="text-4xl md:text-5xl font-serif mb-6 text-white leading-tight">Savor the Charred <br /> Perfection</h2>
            <p className="text-zinc-400 leading-relaxed">Our clay ovens breathe life into every kebab, fired with traditional charcoal for that authentic smoky depth that has defined our kitchen for years.</p>
          </div>
        </div>
        <div className="grain" />
      </section>

      {/* Digital Menu Section */}
      <section id="menu" className="py-32 bg-secondary relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center mb-20">
            <p className="text-primary font-bold tracking-[0.3em] uppercase text-xs mb-4">Our Specialties</p>
            <h2 className="text-4xl md:text-6xl font-serif text-center text-white">The Multicuisine Palette</h2>
          </div>
          <Menu />
        </div>
      </section>

      {/* Decorative Parallax Section 2 */}
      <section className="relative py-20 flex items-center justify-center overflow-hidden bg-background">
        <div className="container mx-auto px-6 flex flex-col md:flex-row-reverse justify-between items-center relative z-10 gap-12">
          <ParallaxDish
            src="/noodles-parallax.png"
            alt="Chinese Noodles"
            className="w-64 h-64 md:w-80 md:h-80"
            speed={0.8}
          />
          <div className="text-center md:text-right max-w-lg">
            <p className="text-primary font-bold tracking-widest uppercase text-xs mb-4">Indo-Chinese Mastery</p>
            <h2 className="text-4xl md:text-5xl font-serif mb-6 text-white leading-tight">Flames, Steam <br /> & Umami</h2>
            <p className="text-zinc-400 leading-relaxed">Experience the high-heat mastery of our wok chefs, delivering that signature breath of a wok in every strand of noodle and every crisp floret of Manchurian.</p>
          </div>
        </div>
        <div className="grain" />
      </section>

      {/* Reservation Section */}
      <section id="reservation" className="py-32 bg-secondary relative">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <p className="text-primary font-bold tracking-[0.3em] uppercase text-xs mb-4">Book Your Table</p>
            <h2 className="text-4xl md:text-6xl font-serif text-white mb-6">Experience the Tradition</h2>
            <p className="text-zinc-400">Join us for an unforgettable dining experience. Secure your table today and let us prepare a feast for you.</p>
          </div>
          <ReservationForm />
        </div>
      </section>

      {/* Image Gallery Section */}
      <Gallery />

      {/* Location Section */}
      <Location />

      {/* Footer */}
      <footer className="py-20 bg-zinc-950 border-t border-white/5 relative">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="flex flex-col items-center gap-6 mb-12"
          >
            <div className="relative w-20 h-20 rounded-full border border-primary/30 bg-zinc-900/50 flex items-center justify-center p-2.5 overflow-hidden aspect-square shadow-xl shadow-black/20">
              <div className="relative w-full h-full rounded-full overflow-hidden">
                <Image src="/logo.png" alt="Atithyam Logo" fill className="object-contain" />
              </div>
            </div>
            <h2 className="text-xl md:text-3xl font-serif tracking-widest text-white uppercase px-4">Atithyam Multicuisine Restaurant</h2>
            <p className="text-primary text-xs tracking-[0.4em] uppercase">A Tradition of Taste</p>
          </motion.div>
          <div className="flex justify-center gap-8 mb-12">
            {[
              { name: 'Instagram', url: 'https://instagram.com/atithyam' },
              { name: 'Facebook', url: 'https://facebook.com/atithyam' },
              { name: 'Google', url: 'https://www.google.com/search?q=Atithyam+Multicuisine+Restaurant+Bagalur' }
            ].map(social => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-500 hover:text-primary transition-colors text-xs uppercase tracking-widest"
              >
                {social.name}
              </a>
            ))}
          </div>
          <p className="text-zinc-600 text-[10px] tracking-widest uppercase">© 2026 ATITHYAM MULTICUISINE RESTAURANT. ALL RIGHTS RESERVED.</p>
        </div>
      </footer>

      <div className="grain" />
    </main>
  );
}
