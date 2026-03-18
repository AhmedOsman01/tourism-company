"use client";

import { Destination } from "@/data/destinations";
import { useLanguage } from "@/contexts/LanguageContext";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, ArrowUpRight } from "lucide-react";

interface DestinationCardProps {
  destination: Destination;
}

export function DestinationCard({ destination }: DestinationCardProps) {
  const { language } = useLanguage();

  return (
    <Link href={`/destinations/${destination.slug}`}>
      <motion.div
        whileHover={{ y: -8 }}
        className="relative h-96 group rounded-3xl overflow-hidden shadow-premium"
      >
        {/* Background Image */}
        <Image
          src={destination.image}
          alt={destination.name[language]}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

        {/* Content */}
        <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
          <div className="flex items-center gap-2 mb-2">
            <MapPin className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium tracking-wide uppercase">
              {language === "en" ? "Explore" : "استكشف"}
            </span>
          </div>
          
          <div className="flex justify-between items-end group-hover:mb-4 transition-all duration-300">
            <h3 className="text-3xl font-bold tracking-tight">
              {destination.name[language]}
            </h3>
            <div className="bg-primary p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0 duration-300">
              <ArrowUpRight className="h-5 w-5 text-white" />
            </div>
          </div>

          <div className="h-0 group-hover:h-auto overflow-hidden transition-all duration-500 opacity-0 group-hover:opacity-100">
            <p className="text-white/80 text-sm line-clamp-2 leading-relaxed">
              {destination.description[language]}
            </p>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
