"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { tourPackages } from "@/data/packages";
import { User, Settings, Package, BookOpen, Clock, Wallet, Star, ChevronRight, Bell, ArrowRight, MapPin } from "lucide-react";
import { ScrollReveal, listContainerVariants, listItemVariants } from "@/components/motion/MotionLibrary";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import Image from "next/image";

export default function UserDashboard() {
  const { language } = useLanguage();
  
  const userBookings = [
    { ...tourPackages[0], status: "Confirmed", date: "2026-06-15" },
    { ...tourPackages[2], status: "Pending", date: "2026-03-25" },
  ];

  return (
    <main className="flex-grow bg-surface-base py-20">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <section className="mb-20">
           <ScrollReveal>
             <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div className="space-y-2">
                   <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight">
                     {language === 'en' ? 'Ahlan,' : 'أهلاً،'} <span className="text-brand-primary">Ahmed</span>
                   </h1>
                   <p className="text-text-muted font-medium text-lg">
                     {language === 'en' ? 'Your majestic Egyptian journeys await.' : 'رحلاتك المصرية الرائعة في انتظارك.'}
                   </p>
                </div>
                <div className="flex items-center gap-4">
                   <Button variant="outline" size="icon" className="h-12 w-12 rounded-2xl glass-card border-white/5 relative">
                      <Bell className="h-5 w-5" />
                      <span className="absolute top-3 right-3 w-2 h-2 bg-brand-primary rounded-full border-2 border-surface-base" />
                   </Button>
                   <Button variant="premium" className="h-12 px-6 rounded-2xl gap-2 font-bold shadow-premium">
                      <Settings className="h-4 w-4" />
                      {language === 'en' ? 'Manage Account' : 'إدارة الحساب'}
                   </Button>
                </div>
             </div>
           </ScrollReveal>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Sidebar Area - Bento style */}
          <div className="lg:col-span-3 space-y-10">
            <ScrollReveal delay={0.1}>
              <div className="glass-card p-10 rounded-[2.5rem] text-center space-y-6 border-white/5 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative w-32 h-32 rounded-full bg-brand-primary/10 mx-auto flex items-center justify-center border-2 border-brand-primary/20 overflow-hidden">
                   <User className="h-16 w-16 text-brand-primary" />
                </div>
                <div className="relative">
                   <h2 className="text-2xl font-display font-bold">Ahmed Hassan</h2>
                   <p className="text-sm text-text-muted font-bold tracking-wider uppercase mt-1">Prime Member</p>
                </div>
                <div className="relative pt-6 border-t border-white/5 flex grid grid-cols-2 gap-4">
                   <div>
                      <p className="text-xl font-bold">12</p>
                      <p className="text-[10px] uppercase font-bold text-text-muted tracking-widest leading-none">Trips</p>
                   </div>
                   <div>
                      <p className="text-xl font-bold">4.8k</p>
                      <p className="text-[10px] uppercase font-bold text-text-muted tracking-widest leading-none">Points</p>
                   </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <nav className="glass-card p-4 rounded-[2.5rem] border-white/5 lg:sticky lg:top-28">
                <ul className="space-y-2">
                  {[
                    { id: 'bookings', name: language === 'en' ? "My Bookings" : "حجوزاتي", icon: <Package className="h-5 w-5" />, active: true },
                    { id: 'saved', name: language === 'en' ? "Saved Trips" : "الرحلات المحفوظة", icon: <BookOpen className="h-5 w-5" /> },
                    { id: 'support', name: language === 'en' ? "Concierge" : "الدعم", icon: <Clock className="h-5 w-5" /> }
                  ].map((item) => (
                    <li key={item.id}>
                       <button className={cn(
                           "group w-full flex items-center gap-4 px-6 py-4 rounded-3xl transition-all font-bold text-sm",
                           item.active 
                             ? "bg-brand-primary text-brand-secondary shadow-premium" 
                             : "text-text-muted hover:bg-white/[0.03] hover:text-white"
                       )}>
                          <span className={cn(item.active ? "text-brand-secondary" : "group-hover:text-brand-primary transition-colors")}>
                            {item.icon}
                          </span>
                          {item.name}
                          {item.active && <ChevronRight className="ms-auto h-4 w-4" />}
                       </button>
                    </li>
                  ))}
                </ul>
              </nav>
            </ScrollReveal>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-9 space-y-12">
             {/* Stats Bento Grid */}
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { label: "Active Bookings", value: "2", icon: <Package className="h-6 w-6" />, color: "brand-primary" },
                  { label: "Total Spent", value: "258k EGP", icon: <Wallet className="h-6 w-6" />, color: "brand-primary" },
                  { label: "Majestic Points", value: "1,250", icon: <Star className="h-6 w-6" />, color: "brand-primary" },
                ].map((stat, i) => (
                  <ScrollReveal key={i} delay={0.1 * i}>
                    <div className="glass-card p-8 rounded-[2rem] flex flex-col justify-between border-white/5 group hover:border-brand-primary/30 transition-all shadow-spatial">
                       <div className="bg-brand-primary/10 w-12 h-12 rounded-2xl flex items-center justify-center text-brand-primary mb-6 group-hover:scale-110 transition-transform">
                         {stat.icon}
                       </div>
                       <div>
                          <p className="text-xs font-bold text-text-muted uppercase tracking-[0.2em] mb-2">{stat.label}</p>
                          <p className="text-3xl font-display font-bold">{stat.value}</p>
                       </div>
                    </div>
                  </ScrollReveal>
                ))}
             </div>

             {/* Recent Bookings Area */}
             <div className="space-y-8">
                <ScrollReveal>
                  <div className="flex items-center justify-between border-b border-white/5 pb-6">
                     <h3 className="text-3xl font-display font-bold">Upcoming Adventures</h3>
                     <Button variant="link" className="text-brand-primary font-bold tracking-wider hover:no-underline flex items-center gap-2 group p-0">
                       {language === 'en' ? 'Browse History' : 'عرض السجل'}
                       <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                     </Button>
                  </div>
                </ScrollReveal>
                
                <motion.div 
                  className="space-y-8"
                  variants={listContainerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                   {userBookings.map((pkg, i) => (
                      <motion.div 
                        key={i} 
                        variants={listItemVariants}
                        className="glass-card p-8 rounded-[2.5rem] flex flex-col md:flex-row items-center gap-8 group hover:border-brand-primary/40 transition-all border-white/5 shadow-premium overflow-hidden"
                      >
                         <div className="w-full md:w-48 h-32 rounded-[2rem] overflow-hidden relative shrink-0 shadow-spatial">
                            <Image src={pkg.images[0]} alt={pkg.name[language]} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                         </div>
                         <div className="flex-grow space-y-2">
                            <div className="flex items-center gap-3">
                              <span className={cn(
                                  "text-[10px] font-bold uppercase px-3 py-1 rounded-full bg-white/5 tracking-widest",
                                  pkg.status === "Confirmed" ? "text-green-400 border border-green-400/20" : "text-brand-amber border border-brand-amber/20"
                              )}>
                                  {pkg.status}
                              </span>
                              <span className="text-xs text-text-muted font-bold tracking-wider">{pkg.date}</span>
                            </div>
                            <h4 className="font-display font-bold text-2xl tracking-tight">{pkg.name[language]}</h4>
                            <p className="text-sm text-text-muted font-medium flex items-center gap-2">
                               <MapPin className="h-3 w-3 text-brand-primary" />
                               {pkg.hotelName[language]} • {pkg.duration} {language === 'en' ? 'Days' : 'أيام'}
                            </p>
                         </div>
                         <div className="text-center md:text-right shrink-0 space-y-4">
                            <p className="text-2xl font-display font-bold text-brand-primary tracking-tighter">{pkg.price.toLocaleString()} EGP</p>
                            <Button variant="outline" size="sm" className="rounded-xl border-white/10 font-bold hover:bg-brand-primary hover:text-brand-secondary transition-colors px-6">
                              {language === 'en' ? 'Details' : 'التفاصيل'}
                            </Button>
                         </div>
                      </motion.div>
                   ))}
                </motion.div>
             </div>
          </div>
        </div>
      </div>
    </main>
  );
}
