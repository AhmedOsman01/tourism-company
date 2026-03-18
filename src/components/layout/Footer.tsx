"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import { Palmtree, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  const { t } = useLanguage();

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="p-2 gold-gradient rounded-xl shadow-lg">
                <Palmtree className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Egypt<span className="text-primary">Tours</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {t.footer.aboutCompany}
            </p>
            <div className="flex items-center gap-4 pt-4">
              <Button variant="ghost" size="icon" className="text-primary hover:text-primary/80">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-primary hover:text-primary/80">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-primary hover:text-primary/80">
                <Twitter className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white">{t.footer.quickLinks}</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/hajj" className="hover:text-primary transition-colors">{t.nav.hajj}</Link></li>
              <li><Link href="/umrah" className="hover:text-primary transition-colors">{t.nav.umrah}</Link></li>
              <li><Link href="/trips" className="hover:text-primary transition-colors">{t.nav.domestic}</Link></li>
              <li><Link href="/destinations" className="hover:text-primary transition-colors">{t.nav.destinations}</Link></li>
              <li><Link href="/blog" className="hover:text-primary transition-colors">{t.nav.blog}</Link></li>
            </ul>
          </div>

          {/* Contact Us */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white">{t.footer.contactUs}</h3>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span>123 Tahrir Square, Cairo, Egypt</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span>+20 123 456 7890</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span>info@egypttours.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white">{t.footer.newsletter}</h3>
            <p className="text-sm text-muted-foreground">
              Subscribe to get latest travel updates and offers.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Email address"
                className="bg-accent/10 border border-border/50 rounded-md px-3 py-2 text-sm w-full focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <Button variant="premium" size="sm">
                {t.footer.subscribe}
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-muted-foreground">
          <p>© {currentYear} Egypt Tours. {t.footer.rights}</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
