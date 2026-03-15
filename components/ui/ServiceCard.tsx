import { Service } from "@/types/service";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <div className="group flex flex-col h-full border border-noir/10 bg-cream dark:bg-noir dark:border-cream/10 p-10 transition-all duration-500 hover:border-gold dark:hover:border-gold">
      
      {/* Icon / Design Accent */}
      <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-sm bg-gold/10 text-gold transition-transform duration-500 group-hover:-translate-y-2">
        <div className="h-3 w-3 bg-gold" />
      </div>
      
      {/* Content */}
      <div className="flex-1">
        <div className="flex justify-between items-start mb-4">
          <h3 className="font-serif text-2xl text-noir dark:text-cream leading-tight">{service.name}</h3>
          <span className="text-sm font-semibold tracking-widest text-gold uppercase mt-1">{service.price}</span>
        </div>
        
        <p className="text-sm text-noir/90 dark:text-cream/90 leading-relaxed mb-6">
          {service.description}
        </p>
      </div>

      {/* Footer Info & Action */}
      <div className="mt-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-noir/5 dark:border-cream/5 pt-6">
        <span className="text-xs uppercase tracking-widest text-noir/60 dark:text-cream/60 flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          {service.duration}
        </span>
        
        <Link href={`/booking?serviceId=${service.id}`}>
          <Button variant="ghost" className="px-0 h-auto hover:bg-transparent group-hover:text-gold uppercase text-xs tracking-widest">
            Book Now <span className="ml-2">&rarr;</span>
          </Button>
        </Link>
      </div>
      
    </div>
  );
}
