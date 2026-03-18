"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { ShieldCheck, Headphones, Wallet, Milestone, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { ScrollReveal, listContainerVariants, listItemVariants } from "@/components/motion/MotionLibrary";

export function WhyChooseUs() {
  const { language } = useLanguage();

  const features = [
    {
      icon: <ShieldCheck className="h-8 w-8 text-brand-primary" />,
      title: { en: "Certified & Secure", ar: "معتمد وآمن" },
      description: {
        en: "Official tourism license and secure payment systems for your peace of mind.",
        ar: "رخصة سياحية رسمية وأنظمة دفع آمنة لراحتك.",
      },
    },
    {
      icon: <Headphones className="h-8 w-8 text-brand-primary" />,
      title: { en: "24/7 Support", ar: "دعم على مدار الساعة" },
      description: {
        en: "Our dedicated team is available around the clock to assist you.",
        ar: "فريقنا المخصص متاح على مدار الساعة لمساعدتكم.",
      },
    },
    {
      icon: <Wallet className="h-8 w-8 text-brand-primary" />,
      title: { en: "Best Price Guarantee", ar: "ضمان أفضل سعر" },
      description: {
        en: "Premium services at competitive prices without hidden fees.",
        ar: "خدمات مميزة بأسعار تنافسية بدون رسوم خفية.",
      },
    },
    {
      icon: <Milestone className="h-8 w-8 text-brand-primary" />,
      title: { en: "Expert Guides", ar: "مرشدون خبراء" },
      description: {
        en: "Professional guides with deep knowledge of Egypt's history and religious rites.",
        ar: "مرشدون محترفون بمعرفة عميقة بتاريخ مصر والمناسك الدينية.",
      },
    },
  ];

  return (
    <section className="py-32 relative overflow-hidden bg-surface-base">
      {/* Aesthetic Accents */}
      <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-brand-primary/10 via-brand-primary/5 to-transparent opacity-20" />
      <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-brand-primary/10 via-brand-primary/5 to-transparent opacity-20" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <ScrollReveal>
             <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary text-xs font-bold tracking-[0.2em] uppercase mb-4">
               <Sparkles className="h-3.5 w-3.5" />
               {language === 'en' ? 'The EgyptTours Advantage' : 'مميزات إيجيبت تورز'}
             </div>
             <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight">
               {language === 'en' ? 'Why Discerning Travelers Choose Us' : 'لماذا يختارنا المسافرون الباحثون عن التميز'}
             </h2>
             <p className="text-text-muted text-lg max-w-2xl mx-auto mt-6">
               {language === 'en' 
                 ? "We blend ancient hospitality with modern precision to deliver experiences that transcend the ordinary." 
                 : "نمزج بين كرم الضيافة الأصيل والدقة الحديثة لتقديم تجارب تفوق التوقعات."}
             </p>
          </ScrollReveal>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={listContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={listItemVariants}
              className="glass-card p-10 rounded-[2.5rem] bg-surface-raised/30 border-white/5 spatial-shadow group hover:bg-brand-secondary hover:text-white transition-all duration-700"
            >
              <div className="w-20 h-20 rounded-2xl bg-brand-primary/10 flex items-center justify-center group-hover:bg-brand-primary group-hover:rotate-12 transition-all duration-500 mb-8">
                {feature.icon}
              </div>
              <h4 className="text-2xl font-bold mb-4">{feature.title[language]}</h4>
              <p className="text-text-muted group-hover:text-white/70 text-sm leading-relaxed transition-colors duration-500">
                {feature.description[language]}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
