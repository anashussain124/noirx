import React from "react";

interface FeatureCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

export function FeatureCard({ title, description, icon }: FeatureCardProps) {
  return (
    <div className="flex flex-col items-start p-8 border border-noir/5 bg-cream/50 dark:bg-noir/50 dark:border-cream/5 transition-colors hover:bg-gold/5 dark:hover:bg-gold/5">
      <div className="mb-6 h-12 w-12 text-gold">
        {icon || (
          // Default abstract luxury icon
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="12 2 2 7 12 12 22 7 12 2" />
            <polyline points="2 17 12 22 22 17" />
            <polyline points="2 12 12 17 22 12" />
          </svg>
        )}
      </div>
      <h3 className="mb-3 font-serif text-xl tracking-tight text-noir dark:text-cream">{title}</h3>
      <p className="text-sm text-noir/60 dark:text-cream/60 leading-relaxed">
        {description}
      </p>
    </div>
  );
}
