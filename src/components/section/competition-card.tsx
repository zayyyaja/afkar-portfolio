import React, { forwardRef } from "react";
import { DATA } from "@/data/resume";
import { Badge } from "@/components/ui/badge";

export interface CompetitionData {
  id: string;
  year: string;
  competition: string;
  organizer: string;
  role: string;
  achievement: string;
  duration: string;
  location: string;
  technologies?: readonly string[];
  summary: string;
  learnings: string;
  gallery?: readonly string[];
  certificate?: string;
  projectLink?: string;
  order: number;
}

interface CompetitionCardProps {
  comp: CompetitionData;
  zIndex: number;
}

export const CompetitionCard = forwardRef<HTMLDivElement, CompetitionCardProps>(
  ({ comp, zIndex }, ref) => {
    return (
      <div
        ref={ref}
        className="w-full h-auto max-h-[80vh] overflow-y-auto scrollbar-hide bg-card border border-border/10 rounded-[2rem] md:rounded-[2.5rem] p-5 md:p-7 lg:p-8 flex flex-col will-change-transform shadow-xl font-sans"
        style={{ zIndex }}
      >
        {/* Header: Avatar, Name, Handle, Twitter Logo */}
        <div className="flex flex-row items-center justify-between mb-5 md:mb-6">
          <div className="flex items-center gap-3 md:gap-4">
            <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-muted overflow-hidden shrink-0 border border-border/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={DATA.avatarUrl} alt={DATA.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-foreground text-lg md:text-xl">{DATA.name.split(" ")[0]}</span>
                {/* Blue Checkmark */}
                <svg viewBox="0 0 24 24" aria-label="Verified account" className="w-5 h-5 md:w-5 md:h-5 text-[#1d9bf0] fill-current"><g><path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.998-3.918-3.998-.47 0-.92.084-1.336.25C14.818 2.415 13.51 1.5 12 1.5s-2.816.917-3.337 2.25c-.416-.165-.866-.25-1.336-.25-2.21 0-3.918 1.792-3.918 3.998 0 .495.084.965.238 1.4-1.273.65-2.148 2.02-2.148 3.6 0 1.46.827 2.728 2.034 3.425-.087.35-.134.72-.134 1.1 0 2.21 1.71 4 3.918 4 .58 0 1.14-.15 1.63-.42.66 1.15 1.88 1.95 3.28 1.95s2.62-.8 3.28-1.95c.49.27 1.05.42 1.63.42 2.21 0 3.918-1.79 3.918-4 0-.38-.047-.75-.134-1.1 1.207-.698 2.034-1.965 2.034-3.425zm-10.97 5.918c-1.36 0-2.45-1.1-2.45-2.46s1.09-2.46 2.45-2.46 2.45 1.1 2.45 2.46-1.09 2.46-2.45 2.46zM12 20.082c-1.92 0-3.64-1.03-4.55-2.61-.91-1.58-1.05-3.53-.38-5.24.67-1.7 2.19-2.95 4.02-3.3l1.83.6c-1.22.42-2.22 1.41-2.64 2.62l-.6-1.83c.36-1.83 1.61-3.35 3.32-4.02 1.7-.67 3.66-.53 5.24.38 1.58.91 2.61 2.63 2.61 4.55 0 2.82-2.29 5.12-5.11 5.12z"></path></g></svg>
              </div>
              <span className="text-muted-foreground text-base leading-none">@zay.afkar</span>
            </div>
          </div>
          {/* Twitter (X) Logo */}
          <svg viewBox="0 0 24 24" aria-hidden="true" className="w-8 h-8 md:w-9 md:h-9 text-muted-foreground fill-current"><g><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></g></svg>
        </div>

        <div className={`grid gap-6 flex-1 ${comp.gallery?.[0] ? 'grid-cols-1 lg:grid-cols-[1.2fr_1fr]' : 'grid-cols-1'}`}>
          {/* Left Column: Text Content */}
          <div className="flex flex-col justify-between">
            <div>
              {/* Body Text */}
              <div className="text-base md:text-lg leading-relaxed text-foreground whitespace-pre-wrap break-words mb-5">
                <p>
                  Baru saja meraih <strong className="font-bold">{comp.achievement}</strong> di ajang {comp.competition} oleh {comp.organizer}! 🏆
                </p>
                <br />
                <p className="font-light text-foreground/90">{comp.summary}</p>
                <br />
                <p className="font-light text-foreground/90">💡 {comp.learnings}</p>
              </div>

              {/* Tags mapped as hashtags */}
              {comp.technologies && comp.technologies.length > 0 && (
                <div className="flex flex-wrap gap-x-3 gap-y-2 mb-4">
                  {comp.technologies.map((t: string) => (
                    <span key={t} className="text-[#1d9bf0] text-sm md:text-base hover:underline cursor-pointer">
                      #{t.replace(/\s+/g, '')}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Date / Metadata */}
            <div className="text-muted-foreground text-sm md:text-sm hover:underline cursor-pointer mt-auto pt-4 border-t border-border/10">
              {comp.duration}
            </div>
          </div>

          {/* Right Column: Gallery Image (if exists) */}
          {comp.gallery?.[0] && (
            <div className="rounded-2xl md:rounded-3xl overflow-hidden border border-border/20 h-56 lg:h-full min-h-[260px] flex-shrink-0 relative group bg-muted/20">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={comp.gallery[0]} alt="competition" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
          )}
        </div>
      </div>
    );
  }
);

CompetitionCard.displayName = "CompetitionCard";
