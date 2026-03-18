"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Search, MapPin, Calendar, Users } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { AnimatedHeadline, ScrollReveal } from "@/components/motion/MotionLibrary";

export function Hero() {
  const { t, language } = useLanguage();

  return (
    <section className="relative h-[92vh] flex items-center justify-center overflow-hidden noise-overlay">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="/images/destinations/cairo.png" 
          alt="Ancient Egypt" 
          fill 
          className="object-cover scale-105"
          priority
        />
        <div className="absolute inset-0 bg-brand-secondary/70 backdrop-blur-[2px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-base via-transparent to-transparent" />
      </div>

      <div className="container relative z-10 px-4 text-center">
        <div className="max-w-5xl mx-auto space-y-12">
          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-brand-primary/15 border border-brand-primary/30 text-brand-primary text-xs font-bold tracking-[0.3em] uppercase"
          >
            <span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse" />
            {language === 'en' ? 'Unveiling Egypt\'s Majestic Heritage' : 'كشف تراث مصر المهيب'}
          </motion.div>

          {/* Majestic Headline */}
          <AnimatedHeadline 
            text={t.hero.title}
            className="text-[clamp(2.5rem,9vw,7.5rem)] font-display font-bold text-white leading-[1] tracking-tighter mb-8 bg-clip-text"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto font-medium leading-relaxed"
          >
            {t.hero.subtitle}
          </motion.p>
          
          {/* Refined Search Experience */}
          <ScrollReveal delay={1.2} y={40}>
            <div className="max-w-5xl mx-auto mt-16 group">
              <div className="glass-card p-3 rounded-[2.5rem] flex flex-col lg:flex-row items-center gap-3 spatial-shadow border-white/10">
                <div className="flex-1 w-full grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="flex items-center gap-3 px-6 py-4 bg-white/5 rounded-2xl border border-white/10 hover:border-brand-primary/30 transition-colors group/input">
                    <MapPin className="h-5 w-5 text-brand-primary" />
                    <input
                      type="text"
                      placeholder={t.hero.searchPlaceholder}
                      className="bg-transparent border-none focus:outline-none text-white placeholder:text-white/40 w-full text-sm font-medium"
                    />
                  </div>
                  
                  <button className="flex items-center gap-3 px-6 py-4 bg-white/5 rounded-2xl border border-white/10 hover:border-brand-primary/30 transition-colors text-left group/input">
                    <Calendar className="h-5 w-5 text-brand-primary" />
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase tracking-wider text-white/40 font-bold">Departure</span>
                      <span className="text-white/70 text-sm font-medium">Select Date</span>
                    </div>
                  </button>

                  <button className="flex items-center gap-3 px-6 py-4 bg-white/5 rounded-2xl border border-white/10 hover:border-brand-primary/30 transition-colors text-left group/input">
                    <Users className="h-5 w-5 text-brand-primary" />
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase tracking-wider text-white/40 font-bold">Travelers</span>
                      <span className="text-white/70 text-sm font-medium">Add Guests</span>
                    </div>
                  </button>
                </div>

                <Button variant="premium" className="w-full lg:w-auto px-12 py-8 text-lg group rounded-[2rem] h-auto shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all">
                  <Search className="h-6 w-6 me-2" />
                  {t.hero.cta}
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Cinematic Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-white/30"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] font-bold">Discover</span>
        <div className="w-px h-16 bg-gradient-to-b from-brand-primary via-brand-primary/50 to-transparent" />
      </motion.div>
    </section>
  );
}
