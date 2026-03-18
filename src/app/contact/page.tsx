"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function ContactPage() {
  const { language } = useLanguage();

  return (
    <>
      <Header />
      <main className="flex-grow">
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16">
              {/* Contact Info */}
              <div className="lg:w-1/3 space-y-12">
                <div className="space-y-4">
                  <h1 className="text-4xl font-bold tracking-tight">
                    {language === "en" ? "Get in Touch" : "اتصل بنا"}
                  </h1>
                  <p className="text-muted-foreground">
                    Have questions? We are here to help. Reach out to our team via any of these channels.
                  </p>
                </div>

                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold">{language === "en" ? "Our Office" : "مكتبنا"}</h3>
                      <p className="text-muted-foreground text-sm">123 Tahrir Square, Cairo, Egypt</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Phone className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold">{language === "en" ? "Phone" : "الهاتف"}</h3>
                      <p className="text-muted-foreground text-sm">+20 123 456 7890</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold">{language === "en" ? "Email" : "البريد الإلكتروني"}</h3>
                      <p className="text-muted-foreground text-sm">info@egypttours.com</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="lg:w-2/3">
                <div className="glass-card p-8 md:p-12 rounded-[2rem] shadow-xl">
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">{language === "en" ? "Full Name" : "الاسم بالكامل"}</label>
                        <input
                          type="text"
                          className="w-full bg-accent/5 border border-border/50 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">{language === "en" ? "Email" : "البريد الإلكتروني"}</label>
                        <input
                          type="email"
                          className="w-full bg-accent/5 border border-border/50 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">{language === "en" ? "Subject" : "الموضوع"}</label>
                      <input
                        type="text"
                        className="w-full bg-accent/5 border border-border/50 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">{language === "en" ? "Message" : "الرسالة"}</label>
                      <textarea
                        rows={6}
                        className="w-full bg-accent/5 border border-border/50 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                      />
                    </div>
                    <Button variant="premium" className="w-full md:w-auto px-12 py-6 text-lg gap-2">
                      <Send className="h-5 w-5" />
                      {language === "en" ? "Send Message" : "إرسال الرسالة"}
                    </Button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
