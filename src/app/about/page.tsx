"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { CheckCircle, Sparkles, Award, Users, Globe } from "lucide-react";
import Image from "next/image";
import { ScrollReveal, AnimatedHeadline, listContainerVariants, listItemVariants } from "@/components/motion/MotionLibrary";
import { motion } from "framer-motion";

export default function AboutPage() {
  const { language, t } = useLanguage();

  const stats = [
    { label: { en: "Years Experience", ar: "سنوات الخبرة" }, value: "20+", icon: <Award className="h-5 w-5 text-brand-primary" /> },
    { label: { en: "Happy Customers", ar: "عملاء سعداء" }, value: "50k+", icon: <Users className="h-5 w-5 text-brand-primary" /> },
    { label: { en: "Trips Organized", ar: "رحلة منظمة" }, value: "10k+", icon: <Globe className="h-5 w-5 text-brand-primary" /> },
    { label: { en: "Certifications", ar: "شهادات معتمدة" }, value: "15", icon: <Sparkles className="h-5 w-5 text-brand-primary" /> },
  ];

  return (
    <main className="flex-grow">
      <section className="py-32 relative overflow-hidden bg-surface-base noise-overlay">
        {/* Cinematic Header */}
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center space-y-8 mb-24">
            <ScrollReveal>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary text-xs font-bold tracking-[0.2em] uppercase">
                {language === 'en' ? 'Our Legacy' : 'إرثنا'}
              </div>
            </ScrollReveal>
            <AnimatedHeadline 
              text={language === "en" ? "Redefining Travel in Egypt" : "إعادة تعريف السفر في مصر"}
              className="text-[clamp(2.5rem,8vw,6.5rem)] font-display font-bold text-brand-secondary dark:text-white leading-[1.1] tracking-tighter"
            />
            <ScrollReveal delay={0.4}>
              <p className="text-xl md:text-2xl text-text-secondary leading-relaxed max-w-3xl mx-auto font-medium opacity-90">
                {t.footer.aboutCompany} {language === 'en' 
                  ? "We are dedicated to providing spiritual fulfillment and unforgettable memories through our world-class travel services."
                  : "نحن ملتزمون بتوفير الرضا الروحي وذكريات لا تُنسى من خلال خدمات السفر عالمية المستوى لدينا."}
              </p>
            </ScrollReveal>
          </div>

          {/* Majestic Stats */}
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-8 py-20 border-y border-white/10 mt-16"
            variants={listContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {stats.map((stat, i) => (
              <motion.div key={i} variants={listItemVariants} className="text-center space-y-4">
                <div className="mx-auto w-12 h-12 rounded-xl bg-brand-primary/10 flex items-center justify-center mb-2">
                  {stat.icon}
                </div>
                <div className="text-5xl font-display font-bold text-brand-primary tracking-tighter">{stat.value}</div>
                <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted">{stat.label[language]}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Mission Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 py-32 items-center">
            <ScrollReveal y={40}>
              <div className="space-y-10">
                <div className="space-y-4">
                  <h2 className="text-4xl md:text-5xl font-display font-bold">{language === "en" ? "Our Mission" : "مهمتنا"}</h2>
                  <div className="w-20 h-1.5 bg-brand-primary rounded-full" />
                </div>
                <p className="text-lg text-text-secondary leading-relaxed font-medium opacity-80">
                  {language === 'en'
                    ? "To provide seamless, high-quality tourism services that cater to the diverse needs of our clients, ensuring their comfort and satisfaction at every step of their journey. We strive to be the most trusted travel partner in Egypt."
                    : "تقديم خدمات سياحية سلسة وعالية الجودة تلبي الاحتياجات المتنوعة لعملائنا، مع ضمان راحتهم ورضاهم في كل خطوة من رحلتهم. نحن نسعى جاهدين لنكون الشريك الأكثر موثوقية للسفر في مصر."}
                </p>
                <ul className="space-y-6">
                  {[
                    { en: "Integrity and Transparency", ar: "النزاهة والشفافية" },
                    { en: "Customer-Centric Approach", ar: "التركيز على العميل" },
                    { en: "Excellence in Service", ar: "التميز في الخدمة" }
                  ].map((item, i) => (
                    <motion.li 
                      key={i} 
                      className="flex items-center gap-4 group"
                      whileHover={{ x: 10 }}
                    >
                      <div className="p-1 rounded-full bg-brand-primary/20 text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-all">
                        <CheckCircle className="h-5 w-5" />
                      </div>
                      <span className="text-lg font-bold text-brand-secondary dark:text-white">{item[language]}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
            
            <ScrollReveal delay={0.3} y={60}>
              <div className="relative h-[600px] rounded-[3rem] overflow-hidden spatial-shadow group">
                 <Image
                    src="/images/destinations/luxor.png"
                    alt="About Us"
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-brand-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  <div className="absolute bottom-8 left-8 right-8 p-8 glass-card rounded-2xl border-white/20 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700">
                    <p className="text-white font-bold italic">
                      {language === 'en' 
                        ? "\"Exploring Egypt isn't just a trip; it's a journey back in time with those who know its secrets.\""
                        : "\"استكشاف مصر ليس مجرد رحلة؛ بل هو سفر عبر الزمن مع من يعلم أسرارها.\""}
                    </p>
                  </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </main>
  );
}

// end of file
