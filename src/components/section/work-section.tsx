"use client";

import { useState, useEffect } from "react";
import { DATA } from "@/data/resume";
import { motion, AnimatePresence, useSpring, useMotionValue } from "framer-motion";

export default function WorkSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [hoveredWork, setHoveredWork] = useState<any | null>(null);

  // Mouse position tracking for the floating image
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150, mass: 0.5 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="w-full flex flex-col border-t border-border relative overflow-visible">
      {DATA.work.map((work, index) => (
        <motion.div
          key={work.company}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setHoveredIndex(hoveredIndex === index ? null : index);
            }
          }}
          className="group relative flex cursor-pointer flex-col justify-between overflow-hidden border-b border-border py-9 md:flex-row md:items-center md:py-12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          onMouseEnter={() => {
            setHoveredIndex(index);
            setHoveredWork(work);
          }}
          onMouseLeave={() => {
            setHoveredIndex(null);
            setHoveredWork(null);
          }}
        >
          <div className="absolute inset-0 z-0 translate-y-full bg-muted/45 transition-transform duration-500 ease-out group-hover:translate-y-0" />

          <div className="relative z-10 flex w-full flex-col gap-4 md:flex-row md:items-baseline md:gap-12 px-4 md:px-0">
            <h3 className="text-[clamp(2rem,4vw,3.75rem)] font-serif font-normal tracking-tight transition-colors duration-300 group-hover:text-foreground">
              {work.company}
            </h3>
            <div className="flex flex-col gap-2 md:ml-auto md:text-right">
              <span className="text-base font-medium text-foreground/80 md:text-lg">{work.title}</span>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                {work.start} - {work.end ?? "Present"}
              </span>
            </div>
            <AnimatePresence>
              {hoveredIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="relative z-10 w-full overflow-hidden md:hidden" // Description inline mostly for mobile now, but kept for click to expand
                >
                  <div className="pt-4 text-base leading-7 text-muted-foreground">
                    {work.description}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          {/* Expanded text block for desktop when hovered (optional enhancement for accordion) */}
          <AnimatePresence>
              {hoveredIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="relative z-10 w-full overflow-hidden hidden md:block px-4 md:px-0"
                >
                  <div className="max-w-2xl pt-7 text-base leading-7 text-muted-foreground md:text-lg">
                    {work.description}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
        </motion.div>
      ))}

      {/* Floating Hover Image for Work Section */}
      <motion.div
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
          pointerEvents: "none",
          zIndex: 100,
        }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ 
          // We use 'image' if you add it to DATA.work, otherwise fallback to 'logoUrl'
          opacity: hoveredWork && ((hoveredWork as any).image || hoveredWork.logoUrl) ? 1 : 0, 
          scale: hoveredWork && ((hoveredWork as any).image || hoveredWork.logoUrl) ? 1 : 0.8 
        }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="overflow-hidden rounded-2xl shadow-2xl bg-card border border-border/10 w-[300px] h-[200px] md:w-[400px] md:h-[260px] hidden md:block" // Hidden on mobile for better UX
      >
        {hoveredWork && ((hoveredWork as any).image || hoveredWork.logoUrl) && (
          // eslint-disable-next-line @next/next/no-img-element
          <img 
            src={(hoveredWork as any).image || hoveredWork.logoUrl} 
            alt={hoveredWork.company} 
            className="w-full h-full object-cover"
          />
        )}
      </motion.div>
    </div>
  );
}
