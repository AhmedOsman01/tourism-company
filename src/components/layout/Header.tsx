"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "@/components/ui/button";
import { Menu, X, Palmtree, UserCircle } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Header() {
  const { t, language } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: t.nav.home, href: "/" },
    { name: t.nav.hajj, href: "/hajj" },
    { name: t.nav.umrah, href: "/umrah" },
    { name: t.nav.domestic, href: "/trips" },
    { name: t.nav.destinations, href: "/destinations" },
    { name: t.nav.about, href: "/about" },
    { name: t.nav.contact, href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-surface-base/60 backdrop-blur-xl">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        {/* Majestic Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <motion.div 
            whileHover={{ rotate: 10, scale: 1.1 }}
            className="p-2.5 gold-gradient rounded-2xl shadow-premium group-hover:shadow-brand-primary/20 transition-all duration-500"
          >
            <Palmtree className="h-7 w-7 text-white" />
          </motion.div>
          <div className="flex flex-col -space-y-1">
            <span className="text-xl font-display font-bold tracking-tight text-brand-secondary dark:text-white uppercase transition-colors">
              Egypt<span className="text-brand-primary">Tours</span>
            </span>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-primary/60">
              {language === 'en' ? 'Since 1994' : 'منذ ١٩٩٤'}
            </span>
          </div>
        </Link>

        {/* Cinematic Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 bg-surface-raised/30 p-1.5 rounded-2xl border border-white/5">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="relative px-5 py-2 text-sm font-bold text-text-secondary hover:text-brand-primary transition-all group"
            >
              <span className="relative z-10">{item.name}</span>
              <motion.span 
                className="absolute inset-0 bg-brand-primary/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
                layoutId="nav-hover"
              />
            </Link>
          ))}
        </nav>

        {/* Premium Actions */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 pe-4 me-2 border-r border-white/10">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
          
          <Link href="/auth/login">
            <Button variant="ghost" className="hidden md:flex gap-2 rounded-xl px-6 font-bold hover:bg-brand-primary/10 hover:text-brand-primary transition-all">
              <UserCircle className="h-5 w-5" />
              {t.nav.login}
            </Button>
          </Link>
          
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden rounded-xl border border-white/10"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <AnimatePresence mode="wait">
              {isMenuOpen ? (
                <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                  <X className="h-6 w-6" />
                </motion.div>
              ) : (
                <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                  <Menu className="h-6 w-6" />
                </motion.div>
              )}
            </AnimatePresence>
          </Button>
        </div>
      </div>

      {/* Majestic Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -20, height: 0 }}
            className="lg:hidden overflow-hidden border-b border-white/10 bg-surface-base"
          >
            <div className="container mx-auto px-4 py-8 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center px-4 py-4 rounded-2xl bg-surface-raised border border-white/5 font-bold text-text-secondary hover:text-brand-primary hover:border-brand-primary/20 transition-all"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
              <div className="flex items-center justify-between pt-6 border-t border-white/10">
                <div className="flex items-center gap-4">
                  <LanguageSwitcher />
                  <ThemeToggle />
                </div>
                <Link href="/auth/login" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="premium" className="px-8 py-3 rounded-2xl">
                    {t.nav.login}
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
