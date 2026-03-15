"use client";

import { useState } from "react";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { galleryConfig } from "@/config/gallery";

export default function GalleryPage() {
  const [filter, setFilter] = useState<string>("All");
  
  const categories = ["All", ...Array.from(new Set(galleryConfig.map(img => img.category)))];
  
  const filteredImages = filter === "All" 
    ? galleryConfig 
    : galleryConfig.filter(img => img.category === filter);

  return (
    <div className="flex flex-col min-h-screen py-32 bg-cream dark:bg-noir">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
          <SectionHeading title="The Gallery" subtitle="Visual Experience" />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`text-sm font-medium tracking-widest uppercase transition-colors px-4 py-2 border ${
                filter === category 
                  ? "border-gold text-gold bg-gold/5" 
                  : "border-transparent text-noir/50 hover:text-noir dark:text-cream/50 dark:hover:text-cream"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Masonry-style Luxury Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredImages.map((image) => (
            <div 
              key={image.id} 
              className="group relative aspect-[3/4] overflow-hidden bg-noir/5 dark:bg-cream/5 break-inside-avoid animate-in fade-in duration-1000"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                placeholder="blur"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-noir/40 opacity-0 transition-opacity duration-500 group-hover:opacity-100 flex items-center justify-center backdrop-blur-sm">
                <span className="text-cream text-lg font-serif tracking-wide translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  {image.alt}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
