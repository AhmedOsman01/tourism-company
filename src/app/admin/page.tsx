"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { 
  Users, 
  Package, 
  TrendingUp, 
  DollarSign, 
  BarChart3, 
  Calendar,
  MoreVertical,
  CheckCircle,
  Clock,
  LayoutDashboard
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function AdminDashboard() {
  const { language } = useLanguage();

  const stats = [
    { label: "Total Revenue", value: "1,250,000 EGP", icon: <DollarSign className="h-6 w-6" />, color: "bg-blue-500", trend: "+12.5%" },
    { label: "Total Bookings", value: "450", icon: <Package className="h-6 w-6" />, color: "bg-primary", trend: "+8.2%" },
    { label: "Active Users", value: "12,400", icon: <Users className="h-6 w-6" />, color: "bg-green-500", trend: "+5.1%" },
    { label: "Conversion Rate", value: "3.2%", icon: <TrendingUp className="h-6 w-6" />, color: "bg-purple-500", trend: "+2.4%" },
  ];

  const recentBookings = [
    { id: "B123", user: "Ahmed Hassan", trip: "Hajj Premium", amount: "250,000 EGP", status: "Paid", date: "2 mins ago" },
    { id: "B124", user: "Sarah Mansour", trip: "Sharm Escape", amount: "8,500 EGP", status: "Pending", date: "15 mins ago" },
    { id: "B125", user: "Yasin Ali", trip: "Nile Cruise", amount: "12,000 EGP", status: "Paid", date: "45 mins ago" },
    { id: "B126", user: "Mariam Ahmed", trip: "Umrah Special", amount: "45,000 EGP", status: "Failed", date: "1 hour ago" },
  ];

  return (
    <div className="p-8 space-y-8 min-h-screen bg-accent/5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <LayoutDashboard className="h-8 w-8 text-primary" />
            Admin Overview
          </h1>
          <p className="text-muted-foreground">Welcome back, Principal Architect.</p>
        </div>
        <div className="flex items-center gap-3">
           <Button variant="outline" size="sm" className="gap-2">
              <Calendar className="h-4 w-4" />
              Download Report
           </Button>
           <Button variant="premium" size="sm">Create New Package</Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-6 rounded-2xl flex items-center gap-4 border-primary/5"
          >
            <div className={`p-3 rounded-xl ${stat.color} text-white`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{stat.label}</p>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold">{stat.value}</span>
                <span className="text-[10px] text-green-500 font-bold">{stat.trend}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Bookings Table */}
        <div className="lg:col-span-2 glass-card rounded-3xl overflow-hidden border-primary/5">
          <div className="p-6 border-b flex items-center justify-between bg-white/40 dark:bg-black/20">
            <h3 className="font-bold flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-primary" />
              Recent Bookings
            </h3>
            <Button variant="ghost" size="sm">View All</Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-accent/50 text-muted-foreground font-bold uppercase text-[10px] tracking-widest">
                <tr>
                  <th className="px-6 py-4">ID</th>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Trip</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {recentBookings.map((b) => (
                  <tr key={b.id} className="hover:bg-primary/5 transition-colors group">
                    <td className="px-6 py-4 font-bold">{b.id}</td>
                    <td className="px-6 py-4">{b.user}</td>
                    <td className="px-6 py-4 text-xs font-medium uppercase text-muted-foreground">{b.trip}</td>
                    <td className="px-6 py-4 font-bold text-primary">{b.amount}</td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase",
                        b.status === "Paid" ? "bg-green-500/10 text-green-500" : 
                        b.status === "Pending" ? "bg-amber-500/10 text-amber-500" :
                        "bg-red-500/10 text-red-500"
                      )}>
                        {b.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions / Activity */}
        <div className="glass-card p-6 rounded-3xl border-primary/5 space-y-6">
           <h3 className="font-bold border-b pb-4">Activity Log</h3>
           <div className="space-y-6">
              {[
                { text: "New Hajj Booking #B123", time: "2m ago", icon: <CheckCircle className="text-green-500" /> },
                { text: "Refund processed for #B118", time: "1h ago", icon: <Clock className="text-amber-500" /> },
                { text: "Server maintenance complete", time: "4h ago", icon: <CheckCircle className="text-blue-500" /> },
                { text: "Package 'Sharm Escape' edited", time: "1d ago", icon: <LayoutDashboard className="text-primary" /> },
              ].map((log, i) => (
                <div key={i} className="flex items-start gap-4">
                   <div className="mt-1">{log.icon}</div>
                   <div>
                      <p className="text-sm font-medium">{log.text}</p>
                      <p className="text-[10px] text-muted-foreground uppercase">{log.time}</p>
                   </div>
                </div>
              ))}
           </div>
           <Button variant="outline" className="w-full">View System Logs</Button>
        </div>
      </div>
    </div>
  );
}

import { cn } from "@/lib/utils";
