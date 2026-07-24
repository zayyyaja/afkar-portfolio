"use client";

import { DATA } from "@/data/resume";
import { motion, useSpring, useMotionValue } from "framer-motion";
import { useEffect, useState } from "react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import Link from "next/link";

export default function ProjectsSection() {
  const [hoveredProject, setHoveredProject] = useState<any | null>(null);

  // Mouse position tracking for the floating image
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Spring animation for smooth cursor following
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
    <Container id="projects" className="relative py-16 md:py-24 lg:py-32 overflow-visible">
      <div className="mb-16 md:mb-24">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <SectionHeader
            eyebrow="Pengembangan Diri"
            title="Sertifikasi dan Bootcamp"
            description="Kumpulan sertifikasi dan bootcamp yang mendukung pengembangan keterampilan di bidang pemrograman, pengembangan web, dan analisis data."
          />
        </motion.div>
      </div>

      {/* List View */}
      <div className="flex flex-col w-full border-t border-border">
        {DATA.projects.map((proj, id) => {
          const project = proj as any;
          const hasMedia = project.image || project.video;

          return (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.05 * id }}
              className="group w-full"
            >
              <Link
                href={project.href || "#"}
                target={project.href ? "_blank" : undefined}
                className="relative flex flex-col md:flex-row md:items-center py-8 md:py-12 border-b border-border hover:bg-muted/10 transition-colors w-full cursor-pointer px-4 md:px-0"
                onMouseEnter={() => hasMedia && setHoveredProject(project)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                {/* Date Column */}
                <div className="w-full md:w-1/4 mb-4 md:mb-0">
                  <span className="font-mono text-sm tracking-widest uppercase text-muted-foreground group-hover:text-foreground transition-colors">
                    {project.dates}
                  </span>
                </div>

                {/* Title Column */}
                <div className="w-full md:w-2/4 mb-6 md:mb-0">
                  <h3 className="text-3xl md:text-5xl lg:text-6xl font-light tracking-tight text-foreground group-hover:opacity-70 transition-opacity">
                    {project.title}
                  </h3>
                </div>

                {/* Technologies Column */}
                <div className="w-full md:w-1/4 flex flex-wrap gap-2 md:justify-end items-center">
                  {project.technologies?.slice(0, 6).map((tech: string) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs border border-border/50 rounded-full text-muted-foreground bg-background/50 whitespace-nowrap group-hover:border-foreground/20 group-hover:text-foreground/80 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* Floating Hover Image */}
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
          opacity: hoveredProject ? 1 : 0,
          scale: hoveredProject ? 1 : 0.8
        }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="overflow-hidden rounded-2xl shadow-2xl bg-card border border-border/10 w-[300px] h-[200px] md:w-[400px] md:h-[260px] hidden md:block" // Hidden on mobile for better UX
      >
        {hoveredProject && (
          <>
            {hoveredProject.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={hoveredProject.image}
                alt={hoveredProject.title}
                className="w-full h-full object-cover"
              />
            ) : hoveredProject.video ? (
              <video
                src={hoveredProject.video}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
            ) : null}
          </>
        )}
      </motion.div>
    </Container>
  );
}
