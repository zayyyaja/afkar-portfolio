"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

interface EducationCardProps {
  school: string;
  degree: string;
  href: string;
  start: string;
  end: string;
  logoUrl?: string;
}

export function EducationCard({
  school,
  degree,
  href,
  start,
  end,
  logoUrl,
}: EducationCardProps) {
  return (
    <motion.a
      whileHover={{ y: -6, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex flex-col gap-6 overflow-hidden rounded-3xl border border-border bg-card/80 p-7 shadow-sm backdrop-blur-xl transition-colors duration-300 hover:border-foreground/15 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <div className="flex justify-between items-start">
        {logoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={logoUrl}
            alt={school}
            className="w-16 h-16 object-contain grayscale group-hover:grayscale-0 transition-all duration-500"
          />
        ) : (
          <div className="w-16 h-16 bg-muted rounded-full" />
        )}
        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 group-hover:border-foreground/15 group-hover:bg-foreground group-hover:text-background">
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </div>
      </div>
      
      <div className="flex flex-col gap-2 mt-4">
        <h3 className="text-2xl md:text-3xl font-serif font-normal tracking-tight group-hover:text-primary transition-colors">
          {school}
        </h3>
        <p className="text-muted-foreground font-light text-lg">
          {degree}
        </p>
        <span className="text-[10px] uppercase tracking-widest text-muted-foreground/60 mt-4">
          {start} - {end}
        </span>
      </div>
    </motion.a>
  );
}
