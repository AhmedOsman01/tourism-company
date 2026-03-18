"use client";

import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Plane, Users, Wallet, CheckCircle2, ArrowRight, ArrowLeft, Sparkles, ShieldCheck, Download } from "lucide-react";
import { tourPackages, type TourPackage } from "@/data/packages";
import { ScrollReveal } from "@/components/motion/MotionLibrary";
import Image from "next/image";
import { cn } from "@/lib/utils";

type Step = 1 | 2 | 3 | 4;

interface FormData {
  packageId: string;
  travelersCount: number;
  travelers: { name: string; passport: string }[];
  paymentMethod: string;
}

export default function BookingPage() {
  const { language, t, isRTL } = useLanguage();
  const [step, setStep] = useState<Step>(1);
  const [formData, setFormData] = useState({
    packageId: tourPackages[0].id,
    travelersCount: 1,
    travelers: [{ name: "", passport: "" }],
    paymentMethod: "",
  });

  const selectedPackage = tourPackages.find(p => p.id === formData.packageId) || tourPackages[0];

  const nextStep = () => setStep((s) => (s < 4 ? (s + 1) as Step : s));
  const prevStep = () => setStep((s) => (s > 1 ? (s - 1) as Step : s));

  const steps = [
    { id: 1, name: { en: "Plan", ar: "الباقة" }, icon: <Plane className="h-4 w-4" /> },
    { id: 2, name: { en: "Group", ar: "المسافرون" }, icon: <Users className="h-4 w-4" /> },
    { id: 3, name: { en: "Secure", ar: "الدفع" }, icon: <Wallet className="h-4 w-4" /> },
    { id: 4, name: { en: "Confirm", ar: "التأكيد" }, icon: <CheckCircle2 className="h-4 w-4" /> },
  ];

  return (
    <main className="flex-grow bg-surface-base py-20">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Cinematic Header */}
        <section className="mb-20 text-center space-y-4">
           <ScrollReveal>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-primary/20 backdrop-blur-md text-brand-primary text-xs font-bold tracking-[0.3em] uppercase mb-4">
                <ShieldCheck className="h-3.5 w-3.5" />
                {language === 'en' ? 'Secured Booking' : 'حجز آمن'}
              </div>
           </ScrollReveal>
           <ScrollReveal delay={0.1}>
              <h1 className="text-4xl md:text-6xl font-display font-bold tracking-tight">
                {language === 'en' ? 'Complete Your' : 'أكمل'} <span className="text-brand-primary">{language === 'en' ? 'Reservation' : 'حجزك'}</span>
              </h1>
           </ScrollReveal>
        </section>

        {/* Stepper Infrastructure */}
        <div className="flex items-center justify-between mb-20 relative max-w-3xl mx-auto">
           <div className="absolute top-5 left-0 right-0 h-[2px] bg-white/5 z-0" />
           {steps.map((s) => (
              <div key={s.id} className="relative z-10 flex flex-col items-center gap-4">
                <motion.div 
                  initial={false}
                  animate={{
                    backgroundColor: step >= s.id ? "var(--color-brand-primary)" : "rgba(255,255,255,0.05)",
                    scale: step === s.id ? 1.2 : 1,
                    boxShadow: step === s.id ? "0 0 20px var(--color-brand-primary-shallow)" : "none"
                  }}
                  className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 border border-white/10",
                  step >= s.id ? "text-brand-secondary" : "text-text-muted"
                )}>
                  {step > s.id ? <Check className="h-5 w-5" /> : s.icon}
                </motion.div>
                <span className={cn(
                  "text-[10px] font-bold uppercase tracking-[0.2em] hidden sm:block transition-colors duration-500",
                  step >= s.id ? "text-brand-primary" : "text-text-muted"
                )}>
                  {s.name[language]}
                </span>
              </div>
           ))}
        </div>

        <div className="flex flex-col xl:flex-row gap-12 items-start">
          <div className="xl:flex-grow w-full">
            <div className="glass-card p-8 md:p-16 rounded-[3rem] shadow-premium border-white/5 relative overflow-hidden min-h-[600px] flex flex-col bg-white/[0.01]">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                 <Sparkles className="h-20 w-20 text-brand-primary" />
              </div>
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 20, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, x: -20, filter: 'blur(10px)' }}
                  transition={{ duration: 0.5, ease: "circOut" }}
                  className="flex-grow relative z-10"
                >
                  {step === 1 && <PackageSelection formData={formData} setFormData={setFormData} />}
                  {step === 2 && <TravelerDetails formData={formData} setFormData={setFormData} />}
                  {step === 3 && <PaymentMethod formData={formData} setFormData={setFormData} />}
                  {step === 4 && <BookingConfirmation selectedPackage={selectedPackage} />}
                </motion.div>
              </AnimatePresence>

              <div className="flex items-center justify-between pt-12 border-t border-white/5 mt-12 relative z-10">
                <Button 
                  variant="ghost" 
                  onClick={prevStep} 
                  disabled={step === 1 || step === 4}
                  className="gap-3 font-bold tracking-widest uppercase text-xs hover:bg-white/5 rounded-2xl h-14 px-8"
                >
                  <ArrowLeft className={cn("h-4 w-4", isRTL && "rotate-180")} />
                  {language === 'en' ? 'Back' : 'الرجوع'}
                </Button>
                
                {step < 4 ? (
                  <Button variant="premium" onClick={nextStep} className="h-14 px-12 rounded-2xl gap-3 group font-bold shadow-premium">
                    {language === 'en' ? 'Proceed' : 'المتابعة'}
                    <ArrowRight className={cn("h-4 w-4 transition-transform group-hover:translate-x-1", isRTL && "rotate-180 group-hover:-translate-x-1")} />
                  </Button>
                ) : (
                  <Button variant="premium" className="h-14 px-12 rounded-2xl font-bold" onClick={() => window.location.href = '/'}>
                    {language === 'en' ? 'Return Home' : 'العودة للرئيسية'}
                  </Button>
                )}
              </div>
            </div>
          </div>

          {step < 4 && (
            <div className="xl:w-[400px] w-full shrink-0">
              <ScrollReveal delay={0.2}>
                <div className="glass-card p-10 rounded-[2.5rem] space-y-8 sticky top-28 border-brand-primary/20 shadow-premium bg-white/[0.02]">
                  <h3 className="text-2xl font-display font-bold border-b border-white/5 pb-4">
                    {language === 'en' ? 'Journey Summary' : 'ملخص الرحلة'}
                  </h3>
                  
                  <div className="relative h-48 rounded-[2rem] overflow-hidden shadow-spatial group">
                    <Image
                      src={selectedPackage.images[0]}
                      alt={selectedPackage.name[language]}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-secondary/60 to-transparent" />
                  </div>

                  <div className="space-y-6">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                         <div className="h-1.5 w-1.5 rounded-full bg-brand-primary" />
                         <h4 className="font-bold text-[10px] text-brand-primary uppercase tracking-[0.3em]">{selectedPackage.type}</h4>
                      </div>
                      <p className="font-display font-bold text-xl">{selectedPackage.name[language]}</p>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-white/5">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-text-muted">{language === 'en' ? 'Travelers' : 'المسافرون'}:</span>
                        <span className="font-bold text-white bg-white/5 px-3 py-1 rounded-full text-xs">{formData.travelersCount}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-text-muted">{language === 'en' ? 'Rate' : 'السعر'}:</span>
                        <span className="font-bold text-white">{selectedPackage.price.toLocaleString()} {t.common.currency}</span>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-brand-primary/20 flex justify-between items-center">
                      <span className="text-lg font-display font-bold text-text-muted uppercase tracking-widest">{language === 'en' ? 'Total' : 'الإجمالي'}</span>
                      <span className="text-3xl font-display font-bold text-brand-primary tracking-tighter">
                        {(selectedPackage.price * formData.travelersCount).toLocaleString()} {t.common.currency}
                      </span>
                    </div>
                  </div>

                  <div className="bg-brand-primary/5 p-6 rounded-3xl border border-brand-primary/10 flex items-center gap-4">
                     <ShieldCheck className="h-8 w-8 text-brand-primary shrink-0" />
                     <p className="text-[10px] font-medium leading-relaxed uppercase tracking-[0.05em]">
                        {language === 'en' 
                          ? "Your booking is protected by our supreme travel guarantee." 
                          : "حجزك محمي بضماننا الفائق للسفر."}
                     </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

interface StepProps {
  formData: FormData;
  setFormData: (data: FormData) => void;
}

function PackageSelection({ formData, setFormData }: StepProps) {
  const { language } = useLanguage();
  return (
    <div className="space-y-10">
      <div className="space-y-3">
         <h2 className="text-3xl md:text-4xl font-display font-bold">{language === 'en' ? 'Verify Your Selection' : 'تحقق من اختيارك'}</h2>
         <p className="text-text-muted font-medium text-lg">{language === 'en' ? 'Confirm your sacred or exploratory journey before details.' : 'أكد رحلتك قبل البدء في تسجيل بيانات المسافرين.'}</p>
      </div>
      
      <div className="grid grid-cols-1 gap-6">
        {tourPackages.slice(0, 4).map((pkg) => (
          <div 
             key={pkg.id}
             onClick={() => setFormData({...formData, packageId: pkg.id})}
             className={cn(
               "p-8 rounded-[2.5rem] border-2 transition-all cursor-pointer flex flex-col md:flex-row items-center justify-between gap-6 group",
               formData.packageId === pkg.id 
                 ? "border-brand-primary bg-brand-primary/5 shadow-premium" 
                 : "border-white/5 hover:border-brand-primary/20 bg-white/[0.01]"
             )}
          >
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 rounded-2xl overflow-hidden relative shadow-spatial">
                <Image src={pkg.images[0]} alt={pkg.name[language]} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div>
                <h4 className="font-display font-bold text-xl">{pkg.name[language]}</h4>
                <p className="text-[10px] text-brand-primary font-bold uppercase tracking-[0.2em]">{pkg.type} • {pkg.duration} Days</p>
              </div>
            </div>
            <div className="flex items-center gap-8">
              <div className="text-right">
                <p className="text-2xl font-display font-bold text-white tracking-tighter">{pkg.price.toLocaleString()} EGP</p>
              </div>
              <div className={cn(
                "w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all", 
                formData.packageId === pkg.id ? "border-brand-primary bg-brand-primary shadow-[0_0_15px_var(--color-brand-primary)]" : "border-white/10"
              )}>
                 {formData.packageId === pkg.id && <Check className="h-4 w-4 text-brand-secondary font-bold" />}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TravelerDetails({ formData, setFormData }: StepProps) {
  const { language } = useLanguage();
  return (
    <div className="space-y-12">
       <div className="space-y-3">
         <h2 className="text-3xl md:text-4xl font-display font-bold">{language === 'en' ? 'Traveler Logistics' : 'بيانات المسافرين'}</h2>
         <p className="text-text-muted font-medium text-lg">{language === 'en' ? 'Provide information for all participants of this journey.' : 'يرجى تقديم المعلومات لجميع المشاركين في هذه الرحلة.'}</p>
      </div>

      <div className="space-y-10">
        <div className="space-y-6">
          <label className="text-xs font-bold uppercase tracking-[0.3em] text-brand-primary">{language === 'en' ? 'Group Size' : 'عدد الأفراد'}</label>
          <div className="flex flex-wrap items-center gap-4">
            {[1, 2, 3, 4, 5, 8].map(n => (
              <button
                key={n}
                onClick={() => setFormData({...formData, travelersCount: n})}
                className={cn(
                  "w-16 h-16 rounded-[1.25rem] border-2 font-display font-bold text-xl transition-all shadow-spatial",
                  formData.travelersCount === n 
                    ? "border-brand-primary bg-brand-primary text-brand-secondary shadow-[0_0_15px_var(--color-brand-primary-shallow)]" 
                    : "border-white/10 hover:border-brand-primary/30 text-text-muted"
                )}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-8 pt-8 border-t border-white/5">
          <h3 className="font-display font-bold text-2xl tracking-tight">{language === 'en' ? 'Lead Pilgrim / Traveler' : 'المسافر الرئيسي'}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-widest text-text-muted">{language === 'en' ? 'Full Legal Name' : 'الاسم الكامل'}</label>
              <input 
                type="text" 
                placeholder={language === 'en' ? "As in Passport" : "كما في جواز السفر"}
                className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 transition-all font-sans" 
              />
            </div>
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-widest text-text-muted">{language === 'en' ? 'Passport Number' : 'رقم جواز السفر'}</label>
              <input 
                type="text" 
                placeholder="A12345678"
                className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 transition-all font-sans" 
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PaymentMethod({ formData, setFormData }: StepProps) {
  const { language } = useLanguage();
  const methods = [
    { id: "vodafone", name: "Vodafone Cash" },
    { id: "instapay", name: "InstaPay" },
    { id: "visa", name: "Supreme Card (Visa/MC)" },
    { id: "bank", name: "National Bank Transfer" },
  ];

  return (
    <div className="space-y-12">
      <div className="space-y-3">
         <h2 className="text-3xl md:text-4xl font-display font-bold">{language === 'en' ? 'Secure Settlement' : 'تسوية الدفع'}</h2>
         <p className="text-text-muted font-medium text-lg">{language === 'en' ? 'Select your preferred majestic payment channel.' : 'اختر قناة الدفع المفضلة لديك.'}</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {methods.map((m) => (
          <div 
            key={m.id}
            onClick={() => setFormData({...formData, paymentMethod: m.id})}
            className={cn(
              "p-8 rounded-[2.5rem] border-2 transition-all cursor-pointer flex items-center gap-6 group shadow-spatial",
              formData.paymentMethod === m.id 
                ? "border-brand-primary bg-brand-primary/5" 
                : "border-white/5 hover:border-brand-primary/20 bg-white/[0.01]"
            )}
          >
            <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center p-3 shadow-inner border border-white/5 group-hover:scale-110 transition-transform">
               <div className="bg-brand-primary/20 w-full h-full rounded-xl" />
            </div>
            <span className="font-display font-bold text-lg">{m.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function BookingConfirmation({ selectedPackage }: { selectedPackage: TourPackage }) {
  const { language } = useLanguage();
  const [bookingId] = useState(() => `EGT-${Math.floor(Math.random() * 90000) + 10000}`);
  
  return (
    <div className="text-center space-y-10 flex flex-col items-center justify-center min-h-[400px]">
      <div className="relative">
         <motion.div 
           initial={{ scale: 0 }}
           animate={{ scale: 1 }}
           transition={{ type: "spring", damping: 10 }}
           className="w-32 h-32 rounded-full bg-brand-primary/20 flex items-center justify-center relative z-10"
         >
           <CheckCircle2 className="h-16 w-16 text-brand-primary" />
         </motion.div>
         <div className="absolute inset-0 bg-brand-primary blur-3xl opacity-20 animate-pulse" />
      </div>

      <div className="space-y-4">
        <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight">{language === 'en' ? 'Majestic Journey Confirmed' : 'تم تأكيد الرحلة الرائعة'}</h2>
        <p className="text-text-muted text-xl max-w-xl mx-auto font-medium">
          {language === 'en' ? 'Your reservation for' : 'حجزك لرحلة'} <span className="text-brand-primary font-bold">{selectedPackage.name[language]}</span> {language === 'en' ? 'is securely placed.' : 'تم بنجاح.'}
        </p>
      </div>

      <div className="glass-card p-6 px-10 rounded-[2rem] border-brand-primary/20 shadow-premium inline-flex items-center gap-6 bg-brand-primary/5">
        <div className="text-left">
           <span className="text-[10px] font-bold text-brand-primary uppercase tracking-[0.3em] block mb-1">{language === 'en' ? 'Reference ID' : 'رقم الحجز'}</span>
           <span className="font-display font-bold text-2xl tracking-widest text-white">{bookingId}</span>
        </div>
        <div className="h-10 w-px bg-white/10" />
        <Button variant="ghost" className="rounded-xl h-12 px-6 font-bold hover:bg-white/5 gap-2">
           <Download className="h-4 w-4 text-brand-primary" />
           {language === 'en' ? 'Invoice' : 'الفاتورة'}
        </Button>
      </div>
      
      <p className="text-sm text-text-muted font-medium max-w-md italic">
        {language === 'en' 
          ? "A detailed itinerary and official documentation will arrive via email shortly." 
          : "سيتم إرسال خطة الرحلة والوثائق الرسمية عبر البريد الإلكتروني قريباً."}
      </p>
    </div>
  );
}
