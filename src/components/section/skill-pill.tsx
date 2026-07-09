import React, { forwardRef, useMemo } from "react";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface SkillPillProps {
  name: string;
  icon: string | LucideIcon | React.ComponentType<any>;
  mass?: number;
  className?: string;
  style?: React.CSSProperties;
}

const colors = [
  "bg-[#FFD13B] text-black", // Yellow
  "bg-[#FF8B3E] text-black", // Orange
  "bg-[#FF4DFF] text-black", // Pink
  "bg-[#3DF58C] text-black", // Green
  "bg-[#3DEBFF] text-black", // Cyan
  "bg-[#C266FF] text-black", // Purple
  "bg-[#FF3E6C] text-black", // Red-pink
];

export const SkillPill = forwardRef<HTMLDivElement, SkillPillProps>(
  ({ name, icon: Icon, mass = 1, className, style }, ref) => {
    const colorClass = useMemo(() => {
      let hash = 0;
      for (let i = 0; i < name.length; i++) {
        hash = name.charCodeAt(i) + ((hash << 5) - hash);
      }
      const index = Math.abs(hash) % colors.length;
      return colors[index];
    }, [name]);

    return (
      <div
        ref={ref}
        data-mass={mass}
        className={cn(
          "absolute flex items-center justify-center gap-3 px-8 md:px-12 py-4 md:py-6 rounded-full cursor-grab active:cursor-grabbing",
          "shadow-md will-change-transform select-none touch-none",
          colorClass,
          className
        )}
        style={style}
      >
        {typeof Icon === "string" ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={Icon} alt={name} className="w-8 h-8 md:w-10 md:h-10 object-contain pointer-events-none mix-blend-multiply opacity-80" />
        ) : (
          <Icon className="w-8 h-8 md:w-10 md:h-10 pointer-events-none opacity-80" />
        )}
        <span className="font-sans font-medium text-xl md:text-3xl tracking-tight pointer-events-none">
          {name}
        </span>
      </div>
    );
  }
);
SkillPill.displayName = "SkillPill";
