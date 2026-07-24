"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Markdown from "react-markdown";
import { motion } from "framer-motion";

function ProjectImage({ src, alt }: { src: string; alt: string }) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) {
    return <div className="w-full h-full bg-muted" />;
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className="w-full h-full object-cover grayscale contrast-125 transition-all duration-700 ease-out group-hover:grayscale-0 group-hover:scale-[1.03]"
      onError={() => setImageError(true)}
    />
  );
}

interface Props {
  title: string;
  href?: string;
  description: string;
  dates: string;
  tags: readonly string[];
  link?: string;
  image?: string;
  video?: string;
  links?: readonly {
    icon: React.ReactNode;
    type: string;
    href: string;
  }[];
  className?: string;
}

export function ProjectCard({
  title,
  href,
  description,
  dates,
  tags,
  image,
  video,
  links,
  className,
}: Props) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className={cn(
        "group flex flex-col h-full cursor-pointer relative",
        className
      )}
    >
      <Link aria-label={`View project: ${title}`} href={href || "#"} target="_blank" rel="noopener noreferrer" className="relative block aspect-[4/3] w-full overflow-hidden rounded-3xl border border-border/50 bg-muted transition-all duration-500 group-hover:border-foreground/20 group-hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-background/10 to-transparent transition-opacity duration-500 group-hover:opacity-0" />
        {video ? (
          <video
            src={video}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover grayscale contrast-125 transition-all duration-700 ease-out group-hover:grayscale-0 group-hover:scale-[1.03]"
          />
        ) : image ? (
          <ProjectImage src={image} alt={title} />
        ) : (
          <div className="w-full h-full bg-muted" />
        )}
        
        {links && links.length > 0 && (
          <div className="absolute top-4 right-4 flex flex-wrap gap-2 z-20">
            {links.map((link, idx) => (
              <Badge
                key={idx}
                className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] uppercase tracking-widest bg-background/90 backdrop-blur-md text-foreground shadow-sm transition-colors hover:bg-background"
                variant="secondary"
              >
                {link.icon}
                {link.type}
              </Badge>
            ))}
          </div>
        )}
      </Link>
      
      <div className="flex flex-col gap-4 flex-1 mt-6 px-1">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <time className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{dates}</time>
            <h3 className="text-2xl md:text-3xl font-serif font-normal tracking-tight leading-tight transition-colors group-hover:text-foreground">{title}</h3>
          </div>
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border/50 text-muted-foreground transition-all duration-500 ease-out group-hover:border-foreground/15 group-hover:bg-foreground group-hover:text-background group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:shadow-md">
            <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-out group-hover:scale-110" aria-hidden />
          </div>
        </div>
        
        <div className="text-sm flex-1 leading-relaxed text-muted-foreground prose prose-sm prose-p:text-muted-foreground prose-a:text-foreground prose-a:decoration-border prose-a:underline-offset-4 hover:prose-a:text-foreground/80 hover:prose-a:decoration-foreground/50 hover:prose-a:underline-offset-8 prose-a:transition-all prose-a:duration-300">
          <Markdown>{description}</Markdown>
        </div>
        
        {tags && tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
            {tags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="rounded-md px-2.5 py-1 text-[10px] tracking-widest text-muted-foreground bg-muted/60 hover:bg-muted uppercase border border-transparent transition-colors"
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
