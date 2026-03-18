"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Plane, Users, Wallet, CheckCircle2, ArrowRight, ArrowLeft } from "lucide-react";
import { tourPackages, type TourPackage } from "@/data/packages";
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
    { id: 1, name: { en: "Package", ar: "الباقة" }, icon: <Plane className="h-4 w-4" /> },
    { id: 2, name: { en: "Travelers", ar: "المسافرون" }, icon: <Users className="h-4 w-4" /> },
    { id: 3, name: { en: "Payment", ar: "الدفع" }, icon: <Wallet className="h-4 w-4" /> },
    { id: 4, name: { en: "Confirm", ar: "التأكيد" }, icon: <CheckCircle2 className="h-4 w-4" /> },
  ];

  return (
    <>
      <Header />
      <main className="flex-grow bg-accent/5 py-12 md:py-20">
        <div className="container mx-auto px-4 max-w-5xl">
          {/* Stepper */}
          <div className="flex items-center justify-between mb-12 relative overflow-hidden">
             <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-border -translate-y-1/2 z-0" />
             {steps.map((s) => (
                <div key={s.id} className="relative z-10 flex flex-col items-center gap-2">
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300",
                    step >= s.id ? "bg-primary text-white scale-110 shadow-lg" : "bg-white text-muted-foreground border border-border"
                  )}>
                    {step > s.id ? <Check className="h-5 w-5" /> : s.icon}
                  </div>
                  <span className={cn(
                    "text-xs font-bold uppercase tracking-wider hidden sm:block",
                    step >= s.id ? "text-primary" : "text-muted-foreground"
                  )}>
                    {s.name[language]}
                  </span>
                </div>
             ))}
          </div>

          <div className="flex flex-col lg:flex-row gap-12">
            {/* Form Area */}
            <div className="lg:w-2/3">
              <div className="glass-card p-8 md:p-12 rounded-[2.5rem] shadow-premium min-h-[500px] flex flex-col">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex-grow"
                  >
                    {step === 1 && <PackageSelection formData={formData} setFormData={setFormData} />}
                    {step === 2 && <TravelerDetails formData={formData} setFormData={setFormData} />}
                    {step === 3 && <PaymentMethod formData={formData} setFormData={setFormData} />}
                    {step === 4 && <BookingConfirmation selectedPackage={selectedPackage} />}
                  </motion.div>
                </AnimatePresence>

                <div className="flex items-center justify-between pt-12 border-t mt-12">
                  <Button 
                    variant="ghost" 
                    onClick={prevStep} 
                    disabled={step === 1 || step === 4}
                    className="gap-2"
                  >
                    <ArrowLeft className={cn("h-4 w-4", isRTL && "rotate-180")} />
                    Back
                  </Button>
                  
                  {step < 4 ? (
                    <Button variant="premium" onClick={nextStep} className="px-12 gap-2 group">
                      Continue
                      <ArrowRight className={cn("h-4 w-4 transition-transform group-hover:translate-x-1", isRTL && "rotate-180 group-hover:-translate-x-1")} />
                    </Button>
                  ) : (
                    <Button variant="premium" className="px-12" onClick={() => window.location.href = '/'}>
                      Return Home
                    </Button>
                  )}
                </div>
              </div>
            </div>

            {/* Sidebar Summary */}
            {step < 4 && (
              <div className="lg:w-1/3">
                <div className="glass-card p-8 rounded-3xl space-y-6 sticky top-28 border-primary/20">
                  <h3 className="text-xl font-bold">Booking Summary</h3>
                  <div className="relative h-32 rounded-2xl overflow-hidden">
                    <Image
                      src={selectedPackage.images[0]}
                      alt={selectedPackage.name[language]}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-bold text-sm text-primary uppercase tracking-widest">{selectedPackage.type}</h4>
                      <p className="font-bold">{selectedPackage.name[language]}</p>
                    </div>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex justify-between">
                        <span>Travelers:</span>
                        <span className="font-bold text-foreground">{formData.travelersCount}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Price per person:</span>
                        <span className="font-bold text-foreground">{selectedPackage.price.toLocaleString()} {t.common.currency}</span>
                      </div>
                    </div>
                    <div className="pt-4 border-t flex justify-between items-center text-lg font-bold">
                      <span>Total:</span>
                      <span className="text-primary">{(selectedPackage.price * formData.travelersCount).toLocaleString()} {t.common.currency}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

// --- Sub Components ---

interface StepProps {
  formData: FormData;
  setFormData: (data: FormData) => void;
}

function PackageSelection({ formData, setFormData }: StepProps) {
  const { language } = useLanguage();
  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold">Verify Your Package</h2>
      <p className="text-muted-foreground">Please confirm the selected trip package before proceeding to traveler details.</p>
      
      <div className="grid grid-cols-1 gap-4">
        {tourPackages.slice(0, 3).map((pkg) => (
          <div 
             key={pkg.id}
             onClick={() => setFormData({...formData, packageId: pkg.id})}
             className={cn(
               "p-6 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between",
               formData.packageId === pkg.id ? "border-primary bg-primary/5 shadow-md" : "border-border hover:border-primary/20"
             )}
          >
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl overflow-hidden relative">
                <Image src={pkg.images[0]} alt={pkg.name[language]} fill className="object-cover" />
              </div>
              <div>
                <h4 className="font-bold">{pkg.name[language]}</h4>
                <p className="text-xs text-muted-foreground uppercase">{pkg.type} • {pkg.duration} Days</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-bold text-primary">{pkg.price.toLocaleString()} EGP</p>
              <div className={cn("w-5 h-5 rounded-full border-2 flex items-center justify-center mt-2 mx-auto md:ms-auto", formData.packageId === pkg.id ? "border-primary bg-primary" : "border-border")}>
                 {formData.packageId === pkg.id && <Check className="h-3 w-3 text-white" />}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TravelerDetails({ formData, setFormData }: StepProps) {
  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold">Traveler Information</h2>
      <div className="space-y-6">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Number of Travelers</label>
          <div className="flex items-center gap-4">
            {[1, 2, 3, 4, 5].map(n => (
              <button
                key={n}
                onClick={() => setFormData({...formData, travelersCount: n})}
                className={cn(
                  "w-12 h-12 rounded-xl border-2 font-bold transition-all",
                  formData.travelersCount === n ? "border-primary bg-primary text-white" : "border-border hover:border-primary/20"
                )}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4 pt-4">
          <h3 className="font-bold">Lead Traveler Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium">Full Name (as in Passport)</label>
              <input type="text" className="w-full bg-accent/5 border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Passport Number</label>
              <input type="text" className="w-full bg-accent/5 border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PaymentMethod({ formData, setFormData }: StepProps) {
  const methods = [
    { id: "vodafone", name: "Vodafone Cash", icon: "/images/payments/vodafone.png" },
    { id: "instapay", name: "InstaPay", icon: "/images/payments/instapay.png" },
    { id: "visa", name: "Credit Card (Visa/Mastercard)", icon: "/images/payments/card.png" },
    { id: "bank", name: "Bank Transfer", icon: "/images/payments/bank.png" },
  ];

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold">Secure Payment</h2>
      <p className="text-muted-foreground">Choose your preferred payment method available in Egypt.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {methods.map((m) => (
          <div 
            key={m.id}
            onClick={() => setFormData({...formData, paymentMethod: m.id})}
            className={cn(
              "p-6 rounded-2xl border-2 transition-all cursor-pointer flex items-center gap-4",
              formData.paymentMethod === m.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/20"
            )}
          >
            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center p-2 shadow-sm">
               <div className="bg-muted w-full h-full rounded" /> {/* Placeholder for icons */}
            </div>
            <span className="font-bold">{m.name}</span>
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
    <div className="text-center space-y-6 flex flex-col items-center justify-center h-full">
      <div className="w-24 h-24 rounded-full bg-green-500/10 flex items-center justify-center mb-4">
        <CheckCircle2 className="h-12 w-12 text-green-500" />
      </div>
      <h2 className="text-4xl font-bold">Booking Confirmed!</h2>
      <p className="text-muted-foreground text-lg max-w-md mx-auto">
        Your booking for <span className="text-primary font-bold">{selectedPackage.name[language]}</span> has been successfully placed.
      </p>
      <div className="bg-accent/10 p-4 rounded-2xl inline-block">
        <span className="text-sm font-medium text-muted-foreground">Reference ID:</span>
        <span className="ms-2 font-bold tracking-widest uppercase">{bookingId}</span>
      </div>
      <p className="text-sm text-muted-foreground">
        An invoice and confirmation email have been sent to your registered email address.
      </p>
    </div>
  );
}

// end of file
