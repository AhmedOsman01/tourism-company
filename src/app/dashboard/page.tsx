"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { tourPackages } from "@/data/packages";
import { User, Settings, Package, BookOpen, Clock } from "lucide-react";

export default function UserDashboard() {
  const { language } = useLanguage();
  
  const userBookings = [
    { ...tourPackages[0], status: "Confirmed", date: "2026-06-15" },
    { ...tourPackages[2], status: "Pending", date: "2026-03-25" },
  ];

  return (
    <>
      <Header />
      <main className="flex-grow bg-accent/5 py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <aside className="lg:w-1/4 space-y-6">
              <div className="glass-card p-8 rounded-3xl text-center space-y-4">
                 <div className="w-24 h-24 rounded-full bg-primary/20 mx-auto flex items-center justify-center group overflow-hidden border-2 border-primary/20">
                    <User className="h-12 w-12 text-primary" />
                 </div>
                 <div>
                    <h2 className="text-xl font-bold">Ahmed Hassan</h2>
                    <p className="text-sm text-muted-foreground">ahmed@example.com</p>
                 </div>
                 <Button variant="outline" size="sm" className="w-full gap-2">
                    <Settings className="h-4 w-4" />
                    Edit Profile
                 </Button>
              </div>

              <nav className="glass-card p-4 rounded-3xl overflow-hidden">
                <ul className="space-y-1">
                  {[
                    { name: "My Bookings", icon: <Package className="h-4 w-4" />, active: true },
                    { name: "Saved Trips", icon: <BookOpen className="h-4 w-4" /> },
                    { name: "Support", icon: <Clock className="h-4 w-4" /> }
                  ].map((item, i) => (
                    <li key={i}>
                       <button className={cn(
                           "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-medium",
                           item.active ? "bg-primary text-white shadow-md" : "hover:bg-primary/10 text-muted-foreground"
                       )}>
                          {item.icon}
                          {item.name}
                       </button>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            {/* Content */}
            <div className="lg:w-3/4 space-y-8">
               <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    { label: "Active Bookings", value: "2", icon: <Package className="h-6 w-6 text-primary" /> },
                    { label: "Total Spent", value: "258,500 EGP", icon: <Wallet className="h-6 w-6 text-primary" /> },
                    { label: "Points Earned", value: "1,250", icon: <Star className="h-6 w-6 text-primary" /> },
                  ].map((stat, i) => (
                    <div key={i} className="glass-card p-6 rounded-2xl flex items-center justify-between border-primary/10">
                       <div>
                          <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">{stat.label}</p>
                          <p className="text-xl font-bold">{stat.value}</p>
                       </div>
                       <div className="bg-primary/5 p-3 rounded-xl">{stat.icon}</div>
                    </div>
                  ))}
               </div>

               <div className="space-y-6">
                  <div className="flex items-center justify-between">
                     <h3 className="text-2xl font-bold">Recent Bookings</h3>
                     <Button variant="link" size="sm">View All History</Button>
                  </div>
                  
                  <div className="space-y-4">
                     {userBookings.map((pkg, i) => (
                        <div key={i} className="glass-card p-6 rounded-3xl flex flex-col md:flex-row items-center gap-6 group hover:border-primary/50 transition-all border-transparent">
                           <div className="w-full md:w-32 h-24 rounded-2xl overflow-hidden relative shrink-0">
                              <Image src={pkg.images[0]} alt={pkg.name[language]} fill className="object-cover" />
                           </div>
                           <div className="flex-grow space-y-1">
                              <div className="flex items-center gap-2">
                                <span className={cn(
                                    "text-[10px] font-bold uppercase px-2 py-0.5 rounded-full",
                                    pkg.status === "Confirmed" ? "bg-green-500/10 text-green-500" : "bg-amber-500/10 text-amber-500"
                                )}>
                                    {pkg.status}
                                </span>
                                <span className="text-xs text-muted-foreground">{pkg.date}</span>
                              </div>
                              <h4 className="font-bold text-lg">{pkg.name[language]}</h4>
                              <p className="text-xs text-muted-foreground">{pkg.hotelName[language]} • {pkg.duration} Days</p>
                           </div>
                           <div className="text-right shrink-0">
                              <p className="text-lg font-bold text-primary">{pkg.price.toLocaleString()} EGP</p>
                              <Button variant="outline" size="sm" className="mt-2">Download Invoice</Button>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

import { cn } from "@/lib/utils";
import { Star, Wallet } from "lucide-react";
import Image from "next/image";
