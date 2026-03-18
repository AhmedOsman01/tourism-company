"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { tourPackages } from "@/data/packages";
import { PackageCard } from "@/components/ui/PackageCard";
import { motion } from "framer-motion";

export default function DomesticTripsPage() {
  const { language, t } = useLanguage();
  
  const packages = tourPackages.filter(p => p.type === "domestic");

  return (
    <>
      <Header />
      <main className="flex-grow">
        {/* Page Hero */}
        <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
          <div 
            className="absolute inset-0 z-0 bg-cover bg-center"
            style={{ backgroundImage: "url('/images/destinations/sharm.png')" }}
          >
            <div className="absolute inset-0 bg-black/60" />
          </div>
          <div className="container mx-auto px-4 z-10 text-center text-white">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-bold tracking-tight"
            >
              {t.nav.domestic}
            </motion.h1>
            <p className="mt-4 text-xl opacity-90">
              {language === "en" ? "Explore the beauty of Egypt with our exclusive domestic tours." : "استكشف جمال مصر مع جولاتنا الداخلية الحصرية."}
            </p>
          </div>
        </section>

        {/* Package Grid */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {packages.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
