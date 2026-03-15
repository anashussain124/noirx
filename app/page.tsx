import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { servicesConfig } from "@/config/services";
import { reviewsConfig } from "@/config/reviews";

// Image Imports
import heroImage from "@/public/images/hero/noir-exterior-night.jpg";
import mainFloorImage from "@/public/images/interior/noir-main-floor.jpg";
import stylingMirrorsImage from "@/public/images/interior/noir-styling-mirrors.jpg";
import pedicureAreaImage from "@/public/images/interior/noir-pedicure-area.jpg";
import receptionImage from "@/public/images/branding/noir-reception.jpg";
import logoImage from "@/public/images/branding/noir-night-logo.jpg";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section id="hero" className="relative flex min-h-[85vh] items-center justify-center border-b border-noir/10 dark:border-cream/10 overflow-hidden bg-noir pt-20">
        <div className="absolute inset-0 z-0">
          <Image
            src={heroImage}
            alt="NOIR Luxury Salon Exterior at Night"
            fill
            priority
            sizes="100vw"
            quality={85}
            className="object-cover transition-transform duration-[10000ms] ease-out hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black/80" />
        </div>
        <div className="container relative z-10 mx-auto px-6 text-center flex flex-col items-center animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <h1 className="mb-6 font-serif text-6xl md:text-8xl font-light tracking-tighter text-cream">
            Elevate Your <span className="italic text-gold">Style</span>
          </h1>
          <p className="mx-auto mb-10 max-w-xl text-lg text-cream/90 font-light leading-relaxed">
            Experience luxury grooming and premium salon services at NOIR Luxury Salon.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/booking">
              <Button size="lg" variant="gold" className="w-full sm:w-auto px-10">Book Appointment</Button>
            </Link>
            <Link href="/services">
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-cream border-cream/50 hover:bg-cream/10">Explore Services</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section id="services" className="py-32 border-b border-noir/10 dark:border-cream/10 bg-cream dark:bg-noir">
        <div className="container mx-auto px-6">
          <SectionHeading title="Our Services" subtitle="Luxury Offerings" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mt-16">
            {servicesConfig.slice(0, 6).map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
          <div className="mt-16 text-center">
            <Link href="/booking">
              <Button variant="default" size="lg" className="px-10">Book a Session</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Environment Preview Section */}
      <section id="environment" className="py-32 bg-noir/5 dark:bg-white/5 border-b border-noir/10 dark:border-cream/10">
        <div className="container mx-auto px-6">
          <SectionHeading title="Luxury Environment" subtitle="Designed for comfort, privacy and premium grooming." />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
            
            <div className="group relative aspect-square overflow-hidden rounded-xl shadow-lg">
              <Image
                src={mainFloorImage}
                alt="NOIR luxury salon interior styling area"
                fill
                placeholder="blur"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            
            <div className="group relative aspect-square overflow-hidden rounded-xl shadow-lg">
              <Image
                src={stylingMirrorsImage}
                alt="NOIR professional styling mirrors"
                fill
                placeholder="blur"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            
            <div className="group relative aspect-square overflow-hidden rounded-xl shadow-lg hidden md:block lg:block">
              <Image
                src={pedicureAreaImage}
                alt="NOIR salon pedicure lounge"
                fill
                placeholder="blur"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* Mobile-only 3rd card wrapper to handle display neatly, but using grid handles it automatically anyway. */}
          </div>
        </div>
      </section>

      {/* Brand Trust Section */}
      <section id="brand" className="py-32 border-b border-noir/10 dark:border-cream/10 bg-cream dark:bg-noir overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            
            <div className="w-full lg:w-1/2">
               <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl shadow-2xl">
                 <Image 
                   src={receptionImage}
                   alt="NOIR Luxury Reception"
                   fill
                   placeholder="blur"
                   sizes="(max-width: 1024px) 100vw, 50vw"
                   className="object-cover"
                 />
               </div>
            </div>

            <div className="w-full lg:w-1/2 flex flex-col justify-center items-center lg:items-start text-center lg:text-left">
               <h2 className="text-4xl md:text-5xl font-serif text-noir dark:text-cream leading-tight mb-8">
                 The Standard of Excellence
               </h2>
               <p className="text-lg text-noir/90 dark:text-cream/90 leading-relaxed mb-10 max-w-lg">
                 NOIR Luxury Salon is designed to deliver a premium grooming experience through expert stylists, refined interiors and high quality treatments.
               </p>
               <Link href="/services">
                 <Button variant="outline" size="lg" className="px-10 mb-12">View Services</Button>
               </Link>

               {/* Small Logo Mark */}
               <div className="relative w-24 h-24 rounded-full overflow-hidden shadow-md border border-noir/10 dark:border-cream/10">
                 <Image 
                   src={logoImage}
                   alt="NOIR Circular Logo"
                   fill
                   placeholder="blur"
                   sizes="96px"
                   className="object-cover"
                 />
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="reviews" className="py-32 border-b border-noir/10 dark:border-cream/10 bg-noir/5 dark:bg-white/5">
        <div className="container mx-auto px-6">
          <SectionHeading title="Client Testimonials" subtitle="Words of Praise" />
          <div className="grid gap-12 md:grid-cols-3 mt-16">
             {reviewsConfig.map((review) => (
               <div key={review.id} className="text-center p-8">
                 <div className="text-gold text-4xl font-serif mb-6 leading-none">"</div>
                 <p className="text-lg font-light font-serif text-noir dark:text-cream leading-relaxed mb-8 italic">
                   {review.content}
                 </p>
                 <div className="flex flex-col items-center justify-center gap-2 border-t border-gold w-16 pt-4 mx-auto">
                   <span className="text-sm font-semibold uppercase tracking-widest text-gold">{review.author}</span>
                 </div>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 border-b border-noir/10 dark:border-cream/10 bg-cream dark:bg-noir">
         <div className="container mx-auto px-6 max-w-5xl">
            <div className="text-center mb-16">
               <SectionHeading title="Visit Us" subtitle="Get In Touch" />
            </div>
            
            <div className="grid md:grid-cols-2 gap-12 items-center">
               <div className="bg-noir/5 dark:bg-white/5 p-10 rounded-xl space-y-8 text-center md:text-left border border-noir/10 dark:border-white/10">
                  <div>
                    <h2 className="text-gold font-semibold tracking-widest uppercase text-sm mb-3">Address</h2>
                    <p className="text-xl font-serif text-noir dark:text-cream">NOIR Luxury Salon</p>
                    <p className="text-noir/90 dark:text-cream/90 mt-1">Gachibowli, Hyderabad</p>
                  </div>
                  
                  <div>
                    <h2 className="text-gold font-semibold tracking-widest uppercase text-sm mb-3">Hours</h2>
                    <p className="text-lg text-noir dark:text-cream">Open Daily</p>
                    <p className="text-noir/90 dark:text-cream/90 mt-1">10:00 AM – 10:00 PM</p>
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                     <a href="tel:+910000000000" className="inline-flex items-center justify-center px-6 py-3 border border-noir dark:border-cream text-noir dark:text-cream hover:bg-noir hover:text-white dark:hover:bg-cream dark:hover:text-noir transition-colors rounded">
                       Call Us
                     </a>
                     <a href="https://wa.me/910000000000" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-6 py-3 bg-green-500 text-white hover:bg-green-600 transition-colors rounded">
                       WhatsApp
                     </a>
                  </div>
               </div>

               <div className="relative aspect-square md:aspect-[4/3] w-full bg-noir/10 dark:bg-cream/10 rounded-xl overflow-hidden flex items-center justify-center shadow-inner">
                  <span className="text-noir/40 dark:text-cream/40 font-serif italic text-lg tracking-wide">Interactive Map Placeholder</span>
               </div>
            </div>
         </div>
      </section>

      {/* Booking CTA */}
      <section className="py-40 bg-noir text-cream dark:bg-cream dark:text-noir text-center px-6">
        <div className="container mx-auto max-w-3xl flex flex-col items-center">
          <h2 className="text-5xl md:text-7xl font-serif font-light mb-8">Experience Premium Care</h2>
          <p className="text-lg text-cream/90 dark:text-noir/90 mb-12 max-w-xl leading-relaxed">
            Reserve your appointment today and let our master stylists redefine your personal aesthetic in an environment of unequaled luxury.
          </p>
          <Link href="/booking">
            <Button size="lg" variant="gold" className="px-12 py-6 text-lg">
              Book Appointment
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
