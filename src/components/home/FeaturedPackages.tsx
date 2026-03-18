"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { tourPackages } from "@/data/packages";
import { PackageCard } from "@/components/ui/PackageCard";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ScrollReveal, listContainerVariants } from "@/components/motion/MotionLibrary";

export function FeaturedPackages() {
  const { language } = useLanguage();
  
  const featured = tourPackages.filter(p => p.featured).slice(0, 3);

  return (
    <section className="py-32 relative overflow-hidden bg-surface-base noise-overlay">
      {/* Cinematic Background Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-primary/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-20">
          <div className="max-w-3xl space-y-6">
            <ScrollReveal>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary text-xs font-bold tracking-[0.2em] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                {language === "en" ? "Curated Experiences" : "تجارب منسقة"}
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tight mt-4">
                {language === "en" ? "Majestic Travel Packages" : "باقات سفر مهيبة"}
              </h2>
              <p className="text-text-secondary text-lg leading-relaxed max-w-2xl font-medium opacity-80">
                {language === "en" 
                  ? "Explore our most sought-after Hajj, Umrah, and domestic tours, each crafted for supreme comfort and spiritual peace."
                  : "استكشف أكثر رحلات الحج والعمرة والرحلات الداخلية طلبًا، والمصممة خصيصًا لراحتكم وسكينتكم الروحية."}
              </p>
            </ScrollReveal>
          </div>
          <ScrollReveal delay={0.2}>
            <Link href="/trips">
              <Button variant="outline" className="px-10 py-8 text-lg rounded-2xl border-brand-primary/20 text-brand-primary hover:bg-brand-primary/10 transition-all font-bold group">
                {language === "en" ? "Explore All Packages" : "استكشف جميع الباقات"}
                <ArrowRight className="h-5 w-5 ms-3 transition-transform group-hover:translate-x-2" />
              </Button>
            </Link>
          </ScrollReveal>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
          variants={listContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {featured.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
