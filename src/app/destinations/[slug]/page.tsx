"use client";

import { useParams } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { destinations } from "@/data/destinations";
import { tourPackages } from "@/data/packages";
import { PackageCard } from "@/components/ui/PackageCard";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { MapPin, Info, Calendar } from "lucide-react";
import Image from "next/image";

export default function DestinationDetailPage() {
  const { slug } = useParams();
  const { language } = useLanguage();
  
  const destination = destinations.find(d => d.slug === slug);
  const packages = tourPackages.filter(p => 
    p.name.en.toLowerCase().includes(destination?.name.en.toLowerCase() || "") ||
    p.description.en.toLowerCase().includes(destination?.name.en.toLowerCase() || "")
  );

  if (!destination) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold">Destination not found</h1>
            <p className="text-muted-foreground mt-2">The destination you are looking for does not exist.</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <>
      <Header />
      <main className="flex-grow">
        {/* Banner */}
        <div className="relative h-[60vh] w-full overflow-hidden">
          <Image
            src={destination.image}
            alt={destination.name[language]}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-black/40" />
          <div className="absolute bottom-12 left-0 right-0">
            <div className="container mx-auto px-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-3xl space-y-4"
              >
                <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-sm">
                  <MapPin className="h-4 w-4" />
                  {language === "en" ? "Explore" : "استكشف"}
                </div>
                <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight">
                  {destination.name[language]}
                </h1>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 flex flex-col lg:flex-row gap-16">
            <div className="lg:w-2/3 space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold flex items-center gap-3">
                  <Info className="h-6 w-6 text-primary" />
                  {language === "en" ? "About this Destination" : "عن هذه الوجهة"}
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {destination.description[language]} More detailed information about {destination.name[language]} would go here, including history, culture, and what makes it unique in Egypt.
                </p>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Ancient monuments, vibrant markets, and breathtaking landscapes await you in this remarkable corner of our land. Whether you&apos;re seeking history or relaxation, {destination.name[language]} has something for everyone.
                </p>
              </div>

              {/* Related Tours */}
              <div className="space-y-8 pt-8">
                <h2 className="text-3xl font-bold flex items-center gap-3">
                  <Calendar className="h-6 w-6 text-primary" />
                  {language === "en" ? `Tours to ${destination.name.en}` : `رحلات إلى ${destination.name.ar}`}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {packages.map((pkg) => (
                    <PackageCard key={pkg.id} pkg={pkg} />
                  ))}
                  {packages.length === 0 && (
                    <p className="text-muted-foreground italic">
                      {language === "en" ? "Currently no direct packages for this destination." : "لا توجد رحلات مباشرة لهذه الوجهة حالياً."}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Sidebar / CTA */}
            <div className="lg:w-1/3">
              <div className="glass-card p-8 rounded-3xl sticky top-24 space-y-6 border-primary/20 bg-primary/5">
                <h3 className="text-2xl font-bold">{language === "en" ? "Plan Your Trip" : "خطط لرحلتك"}</h3>
                <p className="text-muted-foreground text-sm">
                  Let us help you organize the perfect adventure to {destination.name[language]}.
                </p>
                <ul className="space-y-4 text-sm font-medium">
                  <li className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                      <Star className="h-4 w-4 text-primary" />
                    </div>
                    <span>Handpicked Accommodations</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                      <Star className="h-4 w-4 text-primary" />
                    </div>
                    <span>Local Guided Tours</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                      <Star className="h-4 w-4 text-primary" />
                    </div>
                    <span>Flexible Payment Options</span>
                  </li>
                </ul>
                <Button variant="premium" className="w-full py-6 text-lg">
                  {language === "en" ? "Contact Agent" : "اتصل بالوكيل"}
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

import { Star } from "lucide-react";
