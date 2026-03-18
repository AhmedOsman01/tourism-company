"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { tourPackages } from "@/data/packages";
import { PackageCard } from "@/components/ui/PackageCard";
import { motion } from "framer-motion";
import { ScrollReveal, AnimatedHeadline, listContainerVariants } from "@/components/motion/MotionLibrary";
import { Sparkles, Palmtree } from "lucide-react";

export default function HajjPage() {
  const { language, t } = useLanguage();
  
  const packages = tourPackages.filter(p => p.type === "hajj");

  return (
    <main className="flex-grow">
      {/* Cinematic Page Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden noise-overlay">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-[10000ms] hover:scale-110"
          style={{ backgroundImage: "url('/images/packages/hajj-1.png')" }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-brand-secondary/80 via-brand-secondary/60 to-surface-base" />
        </div>
        
        <div className="container mx-auto px-4 z-10 text-center text-white">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-primary/20 backdrop-blur-md text-brand-primary text-xs font-bold tracking-[0.3em] uppercase mb-6">
              <Sparkles className="h-3.5 w-3.5" />
              {language === 'en' ? 'Sacred Journeys' : 'رحلات إيمانية'}
            </div>
          </ScrollReveal>
          
          <AnimatedHeadline 
            text={t.nav.hajj}
            className="text-6xl md:text-8xl font-display font-bold tracking-tighter mb-8"
          />
          
          <ScrollReveal delay={0.4}>
            <p className="max-w-2xl mx-auto text-xl md:text-2xl font-medium opacity-90 leading-relaxed text-white/80">
              {language === "en" 
                ? "Spiritually fulfilling Hajj packages designed for your supreme comfort and peace of mind." 
                : "باقات حج مصممة لراحتكم وسكينتكم الروحية بأعلى معايير التميز."}
            </p>
          </ScrollReveal>
        </div>

        {/* Cinematic Scroll Accent */}
        <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-surface-base to-transparent" />
      </section>

      {/* Package Selection */}
      <section className="py-32 bg-surface-base relative">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20 border-b border-white/5 pb-10">
            <ScrollReveal>
              <h2 className="text-4xl font-display font-bold">
                {language === 'en' ? 'Available Pilgrimages' : 'الرحلات المتاحة'}
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
               <div className="text-text-muted font-bold uppercase tracking-[0.2em] text-xs">
                 {packages.length} {language === 'en' ? 'Exclusive Packages' : 'باقات حصرية'}
               </div>
            </ScrollReveal>
          </div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12"
            variants={listContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {packages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </motion.div>

          {packages.length === 0 && (
            <ScrollReveal>
              <div className="text-center py-40 glass-card rounded-[3rem] border-white/5 bg-white/[0.02]">
                <Palmtree className="h-20 w-20 text-brand-primary/20 mx-auto mb-8 animate-pulse" />
                <p className="text-2xl font-display font-bold text-text-muted">
                  {language === "en" ? "No Hajj packages are currently listed." : "لا توجد باقات حج مدرجة حالياً."}
                </p>
                <p className="mt-4 text-text-muted/60 font-medium">
                  {language === 'en' ? 'Please check back soon for our next holy departures.' : 'يرجى العودة قريباً لمتابعة مواعيد رحلاتنا القادمة.'}
                </p>
              </div>
            </ScrollReveal>
          )}
        </div>
      </section>
    </main>
  );
}
