"use client";

import { TourPackage } from "@/data/packages";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Star, Clock, Home, ArrowRight } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

interface PackageCardProps {
  pkg: TourPackage;
}

export function PackageCard({ pkg }: PackageCardProps) {
  const { language, t, isRTL } = useLanguage();

  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="glass-card rounded-3xl overflow-hidden group border-none shadow-premium transition-all duration-500"
    >
      <div className="relative h-64 overflow-hidden">
        <Image
          src={pkg.images[0]}
          alt={pkg.name[language]}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
          <div className="bg-primary/90 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
            {pkg.type}
          </div>
          {pkg.featured && (
            <div className="bg-white/90 backdrop-blur-md text-primary text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
              Featured
            </div>
          )}
        </div>
      </div>

      <div className="p-6 space-y-4">
        <div className="flex justify-between items-start">
          <h3 className="text-xl font-bold leading-tight line-clamp-1">
            {pkg.name[language]}
          </h3>
          <div className="flex items-center gap-1 text-primary">
            <Star className="h-4 w-4 fill-primary" />
            <span className="text-sm font-bold">{pkg.rating}</span>
          </div>
        </div>

        <p className="text-muted-foreground text-sm line-clamp-2 min-h-[2.5rem]">
          {pkg.description[language]}
        </p>

        <div className="grid grid-cols-2 gap-4 py-2 border-y border-border/50 text-xs text-muted-foreground font-medium">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-primary" />
            <span>{pkg.duration} {language === "en" ? "Days" : "أيام"}</span>
          </div>
          <div className="flex items-center gap-2">
            <Home className="h-4 w-4 text-primary" />
            <span className="line-clamp-1">{pkg.hotelName[language]}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground">{t.common.priceFrom}</span>
            <span className="text-xl font-bold text-primary">
              {pkg.price.toLocaleString()} <span className="text-sm font-medium">{t.common.currency}</span>
            </span>
          </div>
          <Button variant="premium" size="sm" className="gap-2 group/btn">
            {t.common.bookNow}
            <ArrowRight className={cn("h-4 w-4 transition-transform", isRTL ? "rotate-180 group-hover/btn:-translate-x-1" : "group-hover/btn:translate-x-1")} />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

import { cn } from "@/lib/utils";
