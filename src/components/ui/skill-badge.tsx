"use client";

import { ComponentType } from "react";
import { motion } from "framer-motion";

interface SkillBadgeProps {
  name: string;
  icon?: ComponentType<{ className?: string }>;
}

export function SkillBadge({ name, icon: Icon }: SkillBadgeProps) {
  return (
    <motion.div 
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className="group flex cursor-default items-center gap-3 rounded-full border border-border bg-card/80 px-5 py-3 text-foreground shadow-sm backdrop-blur-xl transition-colors duration-300 hover:border-foreground/15 hover:bg-foreground hover:text-background"
    >
      {Icon && <Icon className="w-5 h-5 grayscale group-hover:grayscale-0 transition-colors" />}
      <span className="text-sm font-semibold tracking-[0.08em] uppercase">{name}</span>
    </motion.div>
  );
}
