"use client";

import { type TourPackage } from "@/data/packages";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Star, Clock, Home, ArrowRight, Wallet, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ScrollReveal } from "@/components/motion/MotionLibrary";

interface PackageCardProps {
  pkg: TourPackage;
}

export function PackageCard({ pkg }: PackageCardProps) {
  const { language, t, isRTL } = useLanguage();

  return (
    <ScrollReveal>
      <div className="glass-card rounded-[2.5rem] overflow-hidden group border-white/5 spatial-shadow bg-surface-raised/40 hover:bg-surface-raised/60 transition-all duration-700">
        <div className="relative h-72 overflow-hidden">
          <Image
            src={pkg.images[0]}
            alt={pkg.name[language]}
            fill
            className="object-cover transition-transform duration-1000 group-hover:scale-110"
          />
          
          {/* Majestic Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-secondary/80 via-transparent to-transparent opacity-60" />
          
          <div className="absolute top-6 left-6 right-6 flex justify-between items-start z-10">
            <div className="bg-brand-secondary/80 backdrop-blur-xl text-white text-[10px] font-bold px-4 py-2 rounded-xl uppercase tracking-[0.2em] border border-white/10">
              {pkg.type}
            </div>
            {pkg.featured && (
              <div className="bg-brand-primary backdrop-blur-md text-white text-[10px] font-bold px-4 py-2 rounded-xl border border-white/20 shadow-xl flex items-center gap-2">
                <ShieldCheck className="h-3 w-3" />
                {language === 'en' ? 'PREMIUM CHOICE' : 'اختيار مميز'}
              </div>
            )}
          </div>
        </div>

        <div className="p-8 space-y-6">
          <div className="flex justify-between items-start gap-4">
            <h3 className="text-2xl font-display font-bold leading-tight group-hover:text-brand-primary transition-colors duration-500">
              {pkg.name[language]}
            </h3>
            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-brand-primary/10 rounded-lg text-brand-primary shrink-0">
              <Star className="h-4 w-4 fill-brand-primary" />
              <span className="text-sm font-bold tracking-tighter">{pkg.rating}</span>
            </div>
          </div>

          <p className="text-text-secondary text-sm line-clamp-2 min-h-[2.5rem] leading-relaxed opacity-80">
            {pkg.description[language]}
          </p>

          <div className="flex flex-wrap gap-4 py-4 border-y border-white/10">
            <div className="flex items-center gap-2 text-text-muted">
              <div className="p-1.5 rounded-lg bg-surface-base border border-white/5">
                <Clock className="h-3.5 w-3.5 text-brand-primary" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider">{pkg.duration} {language === "en" ? "Days" : "أيام"}</span>
            </div>
            <div className="flex items-center gap-2 text-text-muted">
              <div className="p-1.5 rounded-lg bg-surface-base border border-white/5">
                <Home className="h-3.5 w-3.5 text-brand-primary" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider line-clamp-1 max-w-[120px]">{pkg.hotelName[language]}</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <div className="flex flex-col">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted mb-1">
                {t.common.priceFrom}
              </span>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-display font-bold text-brand-primary tracking-tighter">
                  {pkg.price.toLocaleString()}
                </span>
                <span className="text-xs font-bold text-text-muted uppercase tracking-widest">{t.common.currency}</span>
              </div>
            </div>
            <Button variant="premium" className="px-8 py-6 rounded-2xl group/btn h-auto shadow-xl hover:shadow-brand-primary/20 transition-all font-bold">
              {t.common.bookNow}
              <ArrowRight className={cn("h-4 w-4 ms-2 transition-transform", isRTL ? "rotate-180 group-hover/btn:-translate-x-1" : "group-hover/btn:translate-x-1")} />
            </Button>
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}
