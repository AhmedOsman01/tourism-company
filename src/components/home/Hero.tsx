"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Search, MapPin, Calendar, Users } from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-transform duration-10000 hover:scale-110"
        style={{ backgroundImage: "url('/images/destinations/cairo.png')" }}
      >
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10 text-center text-white space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-4"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
            {t.hero.title}
          </h1>
          <p className="text-xl md:text-2xl font-light opacity-90 max-w-2xl mx-auto">
            {t.hero.subtitle}
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="glass-card p-4 rounded-2xl flex flex-col md:flex-row items-center gap-4">
            <div className="flex-1 w-full flex items-center gap-3 px-4 py-2 bg-white/10 rounded-xl border border-white/20">
              <MapPin className="h-5 w-5 text-primary" />
              <input
                type="text"
                placeholder={t.hero.searchPlaceholder}
                className="bg-transparent border-none focus:outline-none text-white placeholder:text-white/60 w-full"
              />
            </div>
            
            <div className="flex-1 w-full flex items-center gap-3 px-4 py-2 bg-white/10 rounded-xl border border-white/20">
              <Calendar className="h-5 w-5 text-primary" />
              <span className="text-white/60 text-sm">Select Date</span>
            </div>

            <div className="flex-1 w-full flex items-center gap-3 px-4 py-2 bg-white/10 rounded-xl border border-white/20">
              <Users className="h-5 w-5 text-primary" />
              <span className="text-white/60 text-sm">Travelers</span>
            </div>

            <Button variant="premium" size="lg" className="w-full md:w-auto gap-2">
              <Search className="h-5 w-5" />
              {t.hero.cta}
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce opacity-70">
        <div className="w-1 h-12 rounded-full border border-white/30 flex justify-center p-1">
          <div className="w-1 h-3 bg-white rounded-full" />
        </div>
      </div>
    </section>
  );
}
