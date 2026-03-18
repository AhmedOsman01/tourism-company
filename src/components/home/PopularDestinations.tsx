"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { destinations } from "@/data/destinations";
import { DestinationCard } from "@/components/ui/DestinationCard";
import { Button } from "@/components/ui/button";
import { Map } from "lucide-react";
import Link from "next/link";

export function PopularDestinations() {
  const { language } = useLanguage();
  
  const featured = destinations.filter(d => d.featured).slice(0, 4);

  return (
    <section className="py-24 bg-accent/5">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-primary font-bold tracking-widest uppercase text-sm">
            {language === "en" ? "Destinations" : "الوجهات"}
          </h2>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
            {language === "en" ? "Explore the Wonders of Egypt" : "اكتشف عجائب مصر"}
          </h3>
          <p className="text-muted-foreground">
            From the bustling streets of Cairo to the serene beaches of the Red Sea, discover the beauty and history of our homeland.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((dest) => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/destinations">
            <Button variant="ghost" size="lg" className="gap-2">
              <Map className="h-5 w-5" />
              {language === "en" ? "View All Destinations" : "عرض جميع الوجهات"}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
