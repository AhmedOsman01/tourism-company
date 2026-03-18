"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Mail, Lock, User, UserPlus, ArrowRight } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function RegisterPage() {
  const { language, t } = useLanguage();

  return (
    <>
      <Header />
      <main className="flex-grow flex items-center justify-center py-20 bg-accent/5">
        <div className="container mx-auto px-4 max-w-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-10 rounded-[2.5rem] shadow-premium space-y-8"
          >
            <div className="text-center space-y-2">
              <h1 className="text-3xl font-bold">{t.nav.register}</h1>
              <p className="text-muted-foreground text-sm">Join us for your next adventure in Egypt.</p>
            </div>

            <form className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input 
                      type="text" 
                      placeholder="John Doe"
                      className="w-full bg-accent/10 border border-border rounded-xl ps-12 pe-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-sans"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input 
                      type="email" 
                      placeholder="name@example.com"
                      className="w-full bg-accent/10 border border-border rounded-xl ps-12 pe-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-sans"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input 
                      type="password" 
                      placeholder="••••••••"
                      className="w-full bg-accent/10 border border-border rounded-xl ps-12 pe-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs text-muted-foreground">
                 <input type="checkbox" className="mt-1" />
                 <span>I agree to the <Link href="/terms" className="text-primary hover:underline">Terms of Service</Link> and <Link href="/privacy" className="text-primary hover:underline">Privacy Policy</Link>.</span>
              </div>

              <Button variant="premium" className="w-full py-6 text-lg gap-2 shadow-lg">
                <UserPlus className="h-5 w-5" />
                {t.nav.register}
              </Button>
            </form>

            <div className="text-center pt-4">
              <p className="text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link href="/auth/login" className="text-primary font-bold hover:underline gap-1 inline-flex items-center">
                  {t.nav.login}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </p>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
}
