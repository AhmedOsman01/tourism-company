"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Calendar, User, ArrowRight } from "lucide-react";

export default function BlogPage() {
  const { language } = useLanguage();
  
  const posts = [
    {
      id: "hajj-guide-2026",
      title: { en: "The Ultimate Guide to Hajj 2026", ar: "الدليل الشامل للحج 2026" },
      excerpt: { en: "Everything you need to know about preparations, rituals, and health tips for your spiritual journey.", ar: "كل ما تحتاج لمعرفته حول الاستعدادات والمناسك والنصائح الصحية لرحلتك الإيمانية." },
      image: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&q=80",
      date: "Oct 12, 2025",
      author: "Sheikh Mahmoud",
      category: { en: "Spiritual", ar: "روحانيات" }
    },
    {
      id: "hidden-gems-siwa",
      title: { en: "Siwa Oasis: Egypt's Hidden Paradise", ar: "واحة سيوة: جنة مصر المخفية" },
      excerpt: { en: "Explore the salt lakes, ancient ruins, and unique culture of the most remote oasis in Egypt.", ar: "استكشف بحيرات الملح والآثار القديمة والثقافة الفريدة لأكثر واحة نائية في مصر." },
      image: "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&q=80",
      date: "Sep 28, 2025",
      author: "Sarah Ahmed",
      category: { en: "Travel", ar: "سفر" }
    },
    {
      id: "nile-cruise-experience",
      title: { en: "Cruising the Nile: Luxor to Aswan", ar: "رحلة النيل: من الأقصر إلى أسوان" },
      excerpt: { en: "Discover why a Nile cruise is the most majestic way to experience Ancient Egypt's wonders.", ar: "اكتشف لماذا تعتبر رحلة النيل الطريقة الأكثر مهابة لتجربة عجائب مصر القديمة." },
      image: "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&q=80",
      date: "Sep 15, 2025",
      author: "Tarek Zeid",
      category: { en: "Experience", ar: "تجربة" }
    }
  ];

  return (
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
  );
}
