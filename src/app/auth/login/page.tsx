"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Mail, Lock, LogIn, ArrowRight } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function LoginPage() {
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
              <h1 className="text-3xl font-bold">{t.nav.login}</h1>
              <p className="text-muted-foreground text-sm">Welcome back! Please enter your details.</p>
            </div>

            <form className="space-y-6">
              <div className="space-y-4">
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
                    <div className="flex justify-between items-center">
                        <label className="text-sm font-medium">Password</label>
                        <Link href="/auth/forgot" className="text-xs text-primary hover:underline">Forgot password?</Link>
                    </div>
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

              <Button variant="premium" className="w-full py-6 text-lg gap-2 shadow-lg">
                <LogIn className="h-5 w-5" />
                {t.nav.login}
              </Button>
            </form>

            <div className="text-center pt-4">
              <p className="text-sm text-muted-foreground">
                Don't have an account?{" "}
                <Link href="/auth/register" className="text-primary font-bold hover:underline gap-1 inline-flex items-center">
                  {t.nav.register}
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
