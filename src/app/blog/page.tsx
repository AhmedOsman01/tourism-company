"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Calendar, User, ArrowRight } from "lucide-react";

export default function BlogPage() {
  const { language, t } = useLanguage();

  const posts = [
    {
      id: "1",
      title: { en: "10 Essential Tips for Hajj Pilgrims", ar: "١٠ نصائح ضرورية لحجاج بيت الله الحرام" },
      excerpt: { 
        en: "Prepare yourself spiritually and physically for the journey of a lifetime with these expert tips.",
        ar: "استعد روحياً وجسدياً لرحلة العمر مع هذه النصائح من الخبراء."
      },
      image: "/images/packages/hajj-1.png",
      date: "2026-03-01",
      author: "Sheikh Ahmed",
      category: { en: "Religious", ar: "ديني" }
    },
    {
      id: "2",
      title: { en: "Exploring the Hidden Gems of Luxor", ar: "استكشاف الكنوز المخفية في الأقصر" },
      excerpt: { 
        en: "Beyond the Valley of the Kings lies unique temples and cultural experiences waiting for you.",
        ar: "بعيداً عن وادي الملوك، تكمن معابد وتجارب ثقافية فريدة في انتظارك."
      },
      image: "/images/destinations/luxor.png",
      date: "2026-02-15",
      author: "Sarah Mansour",
      category: { en: "Domestic", ar: "محلي" }
    },
    {
      id: "3",
      title: { en: "The Ultimate Guide to Sharm El Sheikh Diving", ar: "الدليل الشامل للغوص في شرم الشيخ" },
      excerpt: { 
        en: "Discover the most vibrant coral reefs and marine life in the Red Sea with our diving guide.",
        ar: "اكتشف أكثر الشعاب المرجانية والحياة البحرية حيوية في البحر الأحمر مع دليل الغوص الخاص بنا."
      },
      image: "/images/destinations/sharm.png",
      date: "2026-02-10",
      author: "Captain Mustafa",
      category: { en: "Adventure", ar: "مغامرة" }
    }
  ];

  return (
    <>
      <Header />
      <main className="flex-grow">
        <section className="py-20 bg-background text-center max-w-4xl mx-auto space-y-4 px-4">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            {language === "en" ? "Travel Guides & Stories" : "أدلة السفر وقصصنا"}
          </h1>
          <p className="text-xl text-muted-foreground">
            Discover expert tips, cultural insights, and spiritual guidance for your next journey in Egypt and beyond.
          </p>
        </section>

        <section className="py-20 container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {posts.map((post) => (
              <motion.article 
                key={post.id}
                whileHover={{ y: -5 }}
                className="flex flex-col space-y-4 group"
              >
                <div className="relative h-64 rounded-3xl overflow-hidden shadow-lg">
                  <Image
                    src={post.image}
                    alt={post.title[language]}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-primary">
                    {post.category[language]}
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground font-medium">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {post.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <User className="h-3 w-3" />
                      {post.author}
                    </div>
                  </div>
                  <h2 className="text-2xl font-bold group-hover:text-primary transition-colors">
                    {post.title[language]}
                  </h2>
                  <p className="text-muted-foreground line-clamp-2">
                    {post.excerpt[language]}
                  </p>
                  <Link href={`/blog/${post.id}`} className="inline-flex items-center gap-2 text-primary font-bold group/link">
                    {language === "en" ? "Read More" : "اقرأ المزيد"}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
