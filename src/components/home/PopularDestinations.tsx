"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { destinations } from "@/data/destinations";
import { DestinationCard } from "@/components/ui/DestinationCard";
import { Button } from "@/components/ui/button";
import { Map, MapPinned } from "lucide-react";
import Link from "next/link";
import { ScrollReveal, listContainerVariants } from "@/components/motion/MotionLibrary";
import { motion } from "framer-motion";

export function PopularDestinations() {
  const { language } = useLanguage();
  
  const featured = destinations.filter(d => d.featured).slice(0, 4);

  return (
    <section className="py-32 relative overflow-hidden bg-surface-raised/30">
      {/* Aesthetic Accents */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-64 bg-brand-primary/5 rounded-full blur-[120px]" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-24 space-y-6">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary text-xs font-bold tracking-[0.2em] uppercase">
              <MapPinned className="h-3.5 w-3.5" />
              {language === "en" ? "Legendary Locations" : "مواقع أسطورية"}
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tight mt-4">
              {language === "en" ? "Explore the Wonders" : "اكتشف العجائب"}
            </h2>
            <p className="text-text-secondary text-lg leading-relaxed max-w-2xl mx-auto font-medium opacity-80 mt-6">
              {language === "en" 
                ? "From the golden dunes of the Sahara to the azure depths of the Red Sea, uncover Egypt's timeless mysteries."
                : "من الكثبان الذهبية في الصحراء الكبرى إلى الأعماق الفيروزية للبحر الأحمر، اكتشف أسرار مصر الخالدة."}
            </p>
          </ScrollReveal>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={listContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {featured.map((dest) => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </motion.div>

        <div className="mt-20 text-center">
          <ScrollReveal delay={0.4}>
            <Link href="/destinations">
              <Button variant="ghost" size="lg" className="px-10 py-8 rounded-2xl border border-white/10 bg-white/5 hover:bg-brand-primary/10 text-brand-primary font-bold gap-3 transition-all hover:scale-105">
                <Map className="h-5 w-5" />
                {language === "en" ? "View All Destinations" : "عرض جميع الوجهات"}
              </Button>
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
