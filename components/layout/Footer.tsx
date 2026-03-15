import Link from "next/link";
import { siteConfig } from "@/config/site";
import { contactConfig } from "@/config/contact";

export function Footer() {
  return (
    <footer className="border-t border-noir/10 py-16 dark:border-cream/10 bg-cream dark:bg-noir">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* Logo & Description */}
        <div className="md:col-span-1">
          <Link href="/" className="font-serif text-3xl font-normal tracking-widest uppercase text-noir dark:text-cream block mb-4">
            {siteConfig.shortName}.
          </Link>
          <p className="text-sm text-noir/60 dark:text-cream/60 max-w-xs leading-relaxed">
            {siteConfig.description}
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-serif text-lg mb-6 text-noir dark:text-cream">Explore</h4>
          <ul className="space-y-4 text-sm font-medium tracking-wider uppercase text-noir/60 dark:text-cream/60">
            <li><Link href="/" className="hover:text-gold transition-colors">Home</Link></li>
            <li><Link href="/services" className="hover:text-gold transition-colors">Services</Link></li>
            <li><Link href="/gallery" className="hover:text-gold transition-colors">Gallery</Link></li>
            <li><Link href="/booking" className="hover:text-gold transition-colors">Booking</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-serif text-lg mb-6 text-noir dark:text-cream">Contact</h4>
          <ul className="space-y-4 text-sm text-noir/60 dark:text-cream/60 leading-relaxed">
            <li>{contactConfig.address}</li>
            <li>{contactConfig.hours}</li>
            <li><a href={`tel:${contactConfig.phone}`} className="hover:text-gold transition-colors">{contactConfig.phone}</a></li>
            <li><a href={`mailto:${contactConfig.email}`} className="hover:text-gold transition-colors">{contactConfig.email}</a></li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h4 className="font-serif text-lg mb-6 text-noir dark:text-cream">Connect</h4>
          <ul className="space-y-4 text-sm font-medium tracking-wider uppercase text-noir/60 dark:text-cream/60">
            <li>
              <a href={contactConfig.socials.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
                Instagram
              </a>
            </li>
            <li>
              <a href={contactConfig.socials.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
                Facebook
              </a>
            </li>
          </ul>
        </div>

      </div>
      
      <div className="container mx-auto px-6 mt-16 pt-8 border-t border-noir/5 dark:border-cream/5 flex flex-col md:flex-row items-center justify-between text-xs text-noir/40 dark:text-cream/40 uppercase tracking-widest">
        <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <Link href="#" className="hover:text-gold transition-colors">Privacy Policy</Link>
          <Link href="#" className="hover:text-gold transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
