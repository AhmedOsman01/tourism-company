"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import { Palmtree, Mail, Phone, MapPin, Facebook, Instagram, Twitter, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import {  } from "framer-motion";
import { ScrollReveal } from "@/components/motion/MotionLibrary";

export function Footer() {
  const { t, language } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-secondary text-white relative overflow-hidden noise-overlay">
      {/* Decorative Gradient */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-primary/50 to-transparent" />
      
      <div className="container mx-auto px-4 py-24 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-12">
          {/* Company Identity */}
          <ScrollReveal delay={0.1}>
            <div className="space-y-8">
              <Link href="/" className="flex items-center gap-3 group">
                <div className="p-2.5 gold-gradient rounded-2xl shadow-premium">
                  <Palmtree className="h-7 w-7 text-white" />
                </div>
                <div className="flex flex-col -space-y-1">
                  <span className="text-xl font-display font-bold tracking-tight uppercase">
                    Egypt<span className="text-brand-primary">Tours</span>
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-primary/60">
                    {language === 'en' ? 'Excellence in Travel' : 'تميز في الرحلات'}
                  </span>
                </div>
              </Link>
              <p className="text-white/60 text-sm leading-relaxed max-w-xs font-medium">
                {t.footer.aboutCompany}
              </p>
              <div className="flex items-center gap-3">
                {[Facebook, Instagram, Twitter].map((Icon, i) => (
                  <Button 
                    key={i} 
                    variant="ghost" 
                    size="icon" 
                    className="rounded-xl bg-white/5 border border-white/10 hover:bg-brand-primary hover:text-white transition-all duration-500"
                  >
                    <Icon className="h-5 w-5" />
                  </Button>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Majestic Navigation */}
          <ScrollReveal delay={0.2}>
            <div className="space-y-8">
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-brand-primary">
                {t.footer.quickLinks}
              </h3>
              <ul className="space-y-4 text-sm font-bold text-white/50">
                {[
                  { name: t.nav.hajj, href: "/hajj" },
                  { name: t.nav.umrah, href: "/umrah" },
                  { name: t.nav.domestic, href: "/trips" },
                  { name: t.nav.destinations, href: "/destinations" },
                  { name: t.nav.about, href: "/about" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-brand-primary transition-colors duration-500 flex items-center gap-2 group">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          {/* Contact Sanctuary */}
          <ScrollReveal delay={0.3}>
            <div className="space-y-8">
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-brand-primary">
                {t.footer.contactUs}
              </h3>
              <ul className="space-y-6 text-sm font-medium">
                <li className="flex items-start gap-4 group">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 group-hover:bg-brand-primary/20 transition-all duration-500">
                    <MapPin className="h-5 w-5 text-brand-primary" />
                  </div>
                  <span className="text-white/70 group-hover:text-white transition-colors duration-500">
                    123 Tahrir Square,<br />Cairo, Egypt
                  </span>
                </li>
                <li className="flex items-center gap-4 group">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 group-hover:bg-brand-primary/20 transition-all duration-500">
                    <Phone className="h-5 w-5 text-brand-primary" />
                  </div>
                  <span className="text-white/70 group-hover:text-white transition-colors duration-500">+20 123 456 7890</span>
                </li>
                <li className="flex items-center gap-4 group">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 group-hover:bg-brand-primary/20 transition-all duration-500">
                    <Mail className="h-5 w-5 text-brand-primary" />
                  </div>
                  <span className="text-white/70 group-hover:text-white transition-colors duration-500">info@egypttours.com</span>
                </li>
              </ul>
            </div>
          </ScrollReveal>

          {/* Newsletter Vision */}
          <ScrollReveal delay={0.4}>
            <div className="space-y-8">
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-brand-primary">
                {t.footer.newsletter}
              </h3>
              <p className="text-sm text-white/50 leading-relaxed font-medium">
                {language === 'en' 
                  ? "Subscribe to our Inner Circle for exclusive travel insights and majestic offers."
                  : "اشترك في قائمتنا البريدية للحصول على نصائح سفر حصرية وعروض مهيبة."}
              </p>
              <div className="relative group">
                <input
                  type="email"
                  placeholder={language === 'en' ? "Email address" : "البريد الإلكتروني"}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/50 transition-all placeholder:text-white/20"
                />
                <Button variant="premium" size="sm" className="absolute right-2 top-2 bottom-2 rounded-xl group/btn">
                  <Send className="h-4 w-4 me-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  <span className="hidden sm:inline">{t.footer.subscribe}</span>
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Cinematic Bottom Bar */}
        <div className="mt-24 pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">
          <p>© {currentYear} Egypt Tours. {t.footer.rights}</p>
          <div className="flex gap-8">
            <Link href="/privacy" className="hover:text-brand-primary transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-brand-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
