"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { tourPackages } from "@/data/packages";
import { PackageCard } from "@/components/ui/PackageCard";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function FeaturedPackages() {
  const { language } = useLanguage();
  
  const featured = tourPackages.filter(p => p.featured).slice(0, 3);

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-4">
            <h2 className="text-primary font-bold tracking-widest uppercase text-sm">
              {language === "en" ? "Top Offers" : "أفضل العروض"}
            </h2>
            <h3 className="text-3xl md:text-5xl font-bold tracking-tight">
              {language === "en" ? "Handpicked Travel Packages" : "باقات سفر مختارة بعناية"}
            </h3>
            <p className="text-muted-foreground text-lg">
              Explore our most popular Hajj, Umrah, and domestic tours designed for your comfort.
            </p>
          </div>
          <Link href="/trips">
            <Button variant="outline" className="gap-2 group">
              {language === "en" ? "Explore All Packages" : "استكشف جميع الباقات"}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      </div>
    </section>
  );
}
