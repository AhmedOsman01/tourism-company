"use client";

import { type Destination } from "@/data/destinations";
import { useLanguage } from "@/contexts/LanguageContext";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, ArrowUpRight } from "lucide-react";
import { TiltCard } from "@/components/motion/MotionLibrary";

interface DestinationCardProps {
  destination: Destination;
}

export function DestinationCard({ destination }: DestinationCardProps) {
  const { language } = useLanguage();

  return (
    <Link href={`/destinations/${destination.slug}`} className="block group">
      <TiltCard className="relative h-[480px] rounded-[2.5rem] overflow-hidden spatial-shadow bg-surface-raised transition-all duration-500">
        {/* Majestic Backdrop */}
        <Image
          src={destination.image}
          alt={destination.name[language]}
          fill
          className="object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        
        {/* Sophisticated Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-secondary via-brand-secondary/20 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-700" />
        <div className="absolute inset-0 bg-brand-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        
        {/* Content Layer */}
        <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
          <motion.div 
            className="space-y-4"
            initial={false}
          >
            <div className="flex items-center gap-2 text-brand-primary">
              <MapPin className="h-4 w-4" />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em]">
                {language === "en" ? "Majestic Destination" : "وجهة مهيبة"}
              </span>
            </div>
            
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-4xl font-display font-bold leading-none tracking-tight">
                {destination.name[language]}
              </h3>
              <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-700">
                <ArrowUpRight className="h-6 w-6 text-brand-primary" />
              </div>
            </div>

            <div className="h-0 group-hover:h-auto overflow-hidden transition-all duration-700 opacity-0 group-hover:opacity-100">
              <p className="text-white/60 text-sm leading-relaxed max-w-[90%] transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
                {destination.description[language]}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Premium Edge Highlights */}
        <div className="absolute inset-px rounded-[2.5rem] border border-white/10 pointer-events-none" />
      </TiltCard>
    </Link>
  );
}
