"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { ShieldCheck, Headphones, Wallet, Milestone } from "lucide-react";
import { motion } from "framer-motion";

export function WhyChooseUs() {
  const { language } = useLanguage();

  const features = [
    {
      icon: <ShieldCheck className="h-10 w-10 text-primary" />,
      title: { en: "Certified & Secure", ar: "معتمد وآمن" },
      description: {
        en: "Official tourism license and secure payment systems for your peace of mind.",
        ar: "رخصة سياحية رسمية وأنظمة دفع آمنة لراحتك.",
      },
    },
    {
      icon: <Headphones className="h-10 w-10 text-primary" />,
      title: { en: "24/7 Support", ar: "دعم على مدار الساعة" },
      description: {
        en: "Our dedicated team is available around the clock to assist you.",
        ar: "فريقنا المخصص متاح على مدار الساعة لمساعدتكم.",
      },
    },
    {
      icon: <Wallet className="h-10 w-10 text-primary" />,
      title: { en: "Best Price Guarantee", ar: "ضمان أفضل سعر" },
      description: {
        en: "Premium services at competitive prices without hidden fees.",
        ar: "خدمات مميزة بأسعار تنافسية بدون رسوم خفية.",
      },
    },
    {
      icon: <Milestone className="h-10 w-10 text-primary" />,
      title: { en: "Expert Guides", ar: "مرشدون خبراء" },
      description: {
        en: "Professional guides with deep knowledge of Egypt's history and religious rites.",
        ar: "مرشدون محترفون بمعرفة عميقة بتاريخ مصر والمناسك الدينية.",
      },
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center space-y-4 group"
            >
              <div className="mx-auto w-20 h-20 rounded-2xl bg-primary/5 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                {feature.icon}
              </div>
              <h4 className="text-xl font-bold">{feature.title[language]}</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description[language]}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
