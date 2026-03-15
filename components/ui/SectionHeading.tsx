import React from "react";

interface SectionHeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
}

export function SectionHeading({ title, subtitle, align = "center", className = "", ...props }: SectionHeadingProps) {
  return (
    <div className={`mb-12 flex flex-col ${align === "center" ? "items-center text-center" : align === "right" ? "items-end text-right" : "items-start text-left"} ${className}`}>
      {subtitle && (
        <span className="mb-4 text-xs font-semibold tracking-widest uppercase text-gold">
          {subtitle}
        </span>
      )}
      <h2 
        className="text-4xl md:text-5xl font-serif font-light tracking-tight text-noir dark:text-cream"
        {...props}
      >
        {title}
      </h2>
      <div className="mt-6 h-px w-16 bg-gold" />
    </div>
  );
}
