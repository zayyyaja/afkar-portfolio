"use client";

import React, { useRef } from "react";
import { DATA } from "@/data/resume";
import { Container } from "@/components/ui/container";
import { useCompetitionAnimation } from "@/hooks/useCompetitionAnimation";
import { CompetitionCard } from "./competition-card";

export function CompetitionsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);

  const competitions = DATA.competitionJourney || [];

  // Custom hook handling all GSAP ScrollTrigger logic for header and cards
  useCompetitionAnimation({
    sectionRef,
    headerRef,
    cardsContainerRef,
    competitions,
  });

  return (
    <section ref={sectionRef} id="competitions" className="relative w-full bg-background transition-colors duration-1000 section-bg-color overflow-visible">

      <Container className="relative pt-20 md:pt-28 pb-16 z-10 flex flex-col items-center overflow-visible">

        {/* Header Area */}
        <div ref={headerRef} className="mb-12 md:mb-16 w-full flex flex-col gap-4 md:gap-6 will-change-transform">
          <p data-reveal="ui" className="text-lg md:text-xl font-medium text-muted-foreground">
            Perjalanan Kompetisi
          </p>
          <h2 data-reveal="heading" className="text-[clamp(2.5rem,6vw,5.5rem)] font-sans font-semibold tracking-[-0.04em] text-foreground leading-[1] md:max-w-[95%]">
            Pengalaman yang <span className="text-muted-foreground">terus berkembang</span>
          </h2>
        </div>

        {/* Stacking Cards Area */}
        {/* Container height is measured and set dynamically at runtime via useCompetitionAnimation hook */}
        <div
          ref={cardsContainerRef}
          className="relative w-full min-h-[450px] mx-auto flex flex-col items-center overflow-visible"
        >
          {competitions.map((comp, index) => (
            <div
              key={comp.id}
              className="competition-absolute-card absolute top-0 left-1/2 -translate-x-1/2 will-change-transform flex justify-center w-full"
              style={{
                zIndex: index + 10,
              }}
            >
              <CompetitionCard comp={comp as any} zIndex={index} />
            </div>
          ))}
        </div>

      </Container>
    </section>
  );
}
