"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { servicesConfig } from "@/config/services";
import { BookingData } from "@/types/booking";

function BookingForm() {
  const searchParams = useSearchParams();
  const preSelectedServiceId = searchParams.get("serviceId");

  const [formData, setFormData] = useState<BookingData>({
    serviceId: preSelectedServiceId || "",
    date: "",
    time: "",
    name: "",
    phone: "",
    notes: "" // Required by type but unused in simplified form
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const availableTimes = ["10:00 AM", "11:30 AM", "01:00 PM", "03:00 PM", "05:30 PM", "07:00 PM"];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const getServiceName = (id: string) => {
    return servicesConfig.find(s => s.id === id)?.name || "Luxury Service";
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-center py-32">
      {/* Background Image Setup */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="/images/interior/noir-main-floor.jpg" 
          alt="NOIR Luxury Salon Interior" 
          fill 
          priority
          sizes="100vw"
          className="object-cover" 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />
      </div>

      <div className="container relative z-10 mx-auto px-6 max-w-2xl mt-12">
        {isSubmitted ? (
          <div className="bg-noir/80 backdrop-blur-md border border-gold/20 p-12 text-center rounded-xl shadow-2xl animate-in fade-in zoom-in duration-500">
            <div className="w-20 h-20 mx-auto mb-8 rounded-full bg-gold/20 flex items-center justify-center text-gold border-2 border-gold cursor-default">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-4xl font-serif text-cream mb-4">Request Received</h2>
            <p className="text-cream/80 mb-8 leading-relaxed">
              Thank you, {formData.name.split(' ')[0]}. Your appointment has been securely logged. Our concierge will contact you shortly to confirm.
            </p>
            
            <div className="bg-white/5 p-6 rounded-lg mb-8 text-left border border-white/10 space-y-3">
               <div className="flex justify-between items-center border-b border-white/10 pb-3">
                 <span className="text-cream/60">Service</span>
                 <span className="text-cream font-medium text-right">{getServiceName(formData.serviceId)}</span>
               </div>
               <div className="flex justify-between items-center border-b border-white/10 pb-3">
                 <span className="text-cream/60">Date</span>
                 <span className="text-cream font-medium text-right">{formData.date}</span>
               </div>
               <div className="flex justify-between items-center">
                 <span className="text-cream/60">Time</span>
                 <span className="text-cream font-medium text-right">{formData.time}</span>
               </div>
            </div>

            <Link href="/" className="w-full block">
              <Button size="lg" variant="gold" className="w-full">Return Home</Button>
            </Link>
          </div>
        ) : (
          <div className="bg-noir/80 backdrop-blur-md border border-gold/20 p-8 md:p-12 rounded-xl shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="mb-10 text-center text-cream">
               <h1 className="font-serif text-4xl mb-3">Book Your Luxury Experience</h1>
               <p className="text-cream/70 font-light">The Noir Experience awaits. Reserve your time.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-2 text-left">
                <label className="text-xs uppercase tracking-widest text-gold font-semibold block">Service</label>
                <select
                  required
                  className="w-full bg-black/50 border border-white/10 px-4 py-3 text-cream focus:outline-none focus:border-gold transition-colors appearance-none shadow-sm cursor-pointer rounded-none"
                  value={formData.serviceId}
                  onChange={(e) => setFormData({ ...formData, serviceId: e.target.value })}
                >
                  <option value="" disabled className="text-white/50">Choose a luxury service...</option>
                  {servicesConfig.map((service) => (
                    <option key={service.id} value={service.id} className="bg-noir text-cream">
                      {service.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2 text-left">
                  <label className="text-xs uppercase tracking-widest text-gold font-semibold block">Date</label>
                  <input
                    type="date"
                    required
                    className="w-full bg-black/50 border border-white/10 px-4 py-3 text-cream focus:outline-none focus:border-gold transition-colors shadow-sm rounded-none"
                    value={formData.date}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  />
                </div>
                <div className="space-y-2 text-left">
                  <label className="text-xs uppercase tracking-widest text-gold font-semibold block">Time</label>
                  <select
                    required
                    className="w-full bg-black/50 border border-white/10 px-4 py-3 text-cream focus:outline-none focus:border-gold transition-colors appearance-none shadow-sm cursor-pointer rounded-none"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  >
                    <option value="" disabled className="text-white/50">Available slots...</option>
                    {availableTimes.map((time) => (
                      <option key={time} value={time} className="bg-noir text-cream">{time}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2 text-left">
                  <label className="text-xs uppercase tracking-widest text-gold font-semibold block">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    className="w-full bg-black/50 border border-white/10 px-4 py-3 text-cream focus:outline-none focus:border-gold transition-colors placeholder:text-white/30 rounded-none"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2 text-left">
                  <label className="text-xs uppercase tracking-widest text-gold font-semibold block">Phone</label>
                  <input
                    type="tel"
                    required
                    placeholder="Your Phone Number"
                    className="w-full bg-black/50 border border-white/10 px-4 py-3 text-cream focus:outline-none focus:border-gold transition-colors placeholder:text-white/30 rounded-none"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>

              <div className="pt-6">
                <Button type="submit" size="lg" variant="gold" className="w-full text-noir font-semibold tracking-wide py-4">
                  Request Appointment
                </Button>
                <p className="mt-4 text-center text-xs text-cream/40 uppercase tracking-widest">
                  Secure & Confidential Booking
                </p>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default function BookingPageWrapper() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-noir flex items-center justify-center text-cream">Loading...</div>}>
      <BookingForm />
    </Suspense>
  );
}
