"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { CheckCircle } from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
  const { language, t } = useLanguage();

  const stats = [
    { label: { en: "Years Experience", ar: "سنوات الخبرة" }, value: "20+" },
    { label: { en: "Happy Customers", ar: "عملاء سعداء" }, value: "50k+" },
    { label: { en: "Trips Organized", ar: "رحلة منظمة" }, value: "10k+" },
    { label: { en: "Certifications", ar: "شهادات معتمدة" }, value: "15" },
  ];

  return (
    <>
      <Header />
      <main className="flex-grow">
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                {language === "en" ? "Redefining Travel in Egypt" : "إعادة تعريف السفر في مصر"}
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                {t.footer.aboutCompany} We are dedicated to providing spiritual fulfillment through our Hajj and Umrah services, and unforgettable memories through our domestic tours.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-16 border-y border-border/50 mt-16">
              {stats.map((stat, i) => (
                <div key={i} className="text-center space-y-2">
                  <div className="text-4xl font-bold text-primary">{stat.value}</div>
                  <div className="text-sm font-medium text-muted-foreground">{stat.label[language]}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 py-24">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold">{language === "en" ? "Our Mission" : "مهمتنا"}</h2>
                <p className="text-muted-foreground leading-relaxed">
                  To provide seamless, high-quality tourism services that cater to the diverse needs of our clients, ensuring their comfort and satisfaction at every step of their journey. We strive to be the most trusted travel partner in Egypt.
                </p>
                <ul className="space-y-4">
                  {[
                    { en: "Integrity and Transparency", ar: "النزاهة والشفافية" },
                    { en: "Customer-Centric Approach", ar: "التركيز على العميل" },
                    { en: "Excellence in Service", ar: "التميز في الخدمة" }
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-primary" />
                      <span className="font-medium">{item[language]}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative h-96 rounded-3xl overflow-hidden shadow-2xl">
                 <Image
                    src="/images/destinations/luxor.png"
                    alt="About Us"
                    fill
                    className="object-cover"
                  />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

// end of file
