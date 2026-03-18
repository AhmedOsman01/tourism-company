"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Send, Sparkles, MessageSquare } from "lucide-react";
import { ScrollReveal, AnimatedHeadline } from "@/components/motion/MotionLibrary";
import {  } from "framer-motion";

export default function ContactPage() {
  const { language } = useLanguage();

  return (
    <main className="flex-grow">
      <section className="py-32 relative overflow-hidden bg-surface-base noise-overlay">
        {/* Aesthetic Background Detail */}
        <div className="absolute right-0 top-0 w-1/2 h-full bg-brand-primary/[0.02] -skew-x-12 translate-x-1/3 pointer-events-none" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-24">
            {/* Cinematic Contact Content */}
            <div className="lg:w-2/5 space-y-16">
              <div className="space-y-8">
                <ScrollReveal>
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary text-xs font-bold tracking-[0.2em] uppercase">
                    <MessageSquare className="h-3.5 w-3.5" />
                    {language === 'en' ? 'Connect With Us' : 'تواصل معنا'}
                  </div>
                </ScrollReveal>
                <AnimatedHeadline 
                   text={language === "en" ? "Get in Touch" : "اتصل بنا"}
                   className="text-5xl md:text-7xl font-display font-bold tracking-tight text-brand-secondary dark:text-white"
                />
                <ScrollReveal delay={0.4}>
                  <p className="text-lg md:text-xl text-text-secondary leading-relaxed font-medium opacity-80">
                    {language === 'en' 
                      ? "Have questions about a journey? Reach out to our stewards of Egyptian hospitality." 
                      : "هل لديك أسئلة حول رحلة؟ تواصل مع رعاة الضيافة المصرية لدينا."}
                  </p>
                </ScrollReveal>
              </div>

              <div className="space-y-10">
                {[
                  { icon: <MapPin className="h-6 w-6" />, title: { en: "Our Sanctuary", ar: "ملاذنا" }, detail: "123 Tahrir Square, Cairo, Egypt" },
                  { icon: <Phone className="h-6 w-6" />, title: { en: "Phone Line", ar: "خط الهاتف" }, detail: "+20 123 456 7890" },
                  { icon: <Mail className="h-6 w-6" />, title: { en: "Digital Letter", ar: "رسالة رقمية" }, detail: "info@egypttours.com" },
                ].map((item, i) => (
                  <ScrollReveal key={i} delay={0.5 + i * 0.1} y={20}>
                    <div className="flex items-start gap-6 group">
                      <div className="w-16 h-16 rounded-[1.25rem] bg-surface-raised border border-white/5 flex items-center justify-center shrink-0 spatial-shadow group-hover:bg-brand-primary group-hover:text-white transition-all duration-500">
                        <div className="text-brand-primary group-hover:text-white transition-colors uppercase">
                          {item.icon}
                        </div>
                      </div>
                      <div className="space-y-1 pt-2">
                        <h3 className="text-sm font-bold uppercase tracking-widest text-text-muted">{item.title[language]}</h3>
                        <p className="text-xl font-bold text-brand-secondary dark:text-white">{item.detail}</p>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>

            {/* Majestic Contact Form */}
            <div className="lg:w-3/5">
              <ScrollReveal delay={0.6} y={40}>
                <div className="glass-card p-10 md:p-16 rounded-[3rem] spatial-shadow border-white/10 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-8 opacity-10">
                    <Sparkles className="h-24 w-24 text-brand-primary" />
                  </div>
                  
                  <form className="space-y-10 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      <div className="space-y-3">
                        <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-text-muted">{language === "en" ? "Full Name" : "الاسم بالكامل"}</label>
                        <input
                          type="text"
                          className="w-full bg-surface-base/50 border-b-2 border-white/10 px-0 py-4 focus:outline-none focus:border-brand-primary transition-all text-lg font-medium placeholder:text-text-muted/30"
                          placeholder={language === 'en' ? "Your Name" : "اسمك"}
                        />
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-text-muted">{language === "en" ? "Email Address" : "البريد الإلكتروني"}</label>
                        <input
                          type="email"
                          className="w-full bg-surface-base/50 border-b-2 border-white/10 px-0 py-4 focus:outline-none focus:border-brand-primary transition-all text-lg font-medium placeholder:text-text-muted/30"
                          placeholder={language === 'en' ? "email@example.com" : "email@example.com"}
                        />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-text-muted">{language === "en" ? "Subject of Inquiry" : "موضوع الاستفسار"}</label>
                      <input
                        type="text"
                        className="w-full bg-surface-base/50 border-b-2 border-white/10 px-0 py-4 focus:outline-none focus:border-brand-primary transition-all text-lg font-medium placeholder:text-text-muted/30"
                        placeholder={language === 'en' ? "How can we help?" : "كيف يمكننا المساعدة؟"}
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-text-muted">{language === "en" ? "Your Message" : "رسالتك"}</label>
                      <textarea
                        rows={5}
                        className="w-full bg-surface-base/50 border-b-2 border-white/10 px-0 py-4 focus:outline-none focus:border-brand-primary transition-all text-lg font-medium resize-none placeholder:text-text-muted/30"
                        placeholder={language === 'en' ? "Tell us your dreams..." : "أخبرنا عن أحلامك..."}
                      />
                    </div>
                    <Button variant="premium" className="w-full py-10 text-xl font-bold rounded-2xl gap-3 shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all">
                      <Send className="h-6 w-6" />
                      {language === "en" ? "Send Message" : "إرسال الرسالة"}
                    </Button>
                  </form>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
