"use client";

import React, { useRef } from "react";
import { DATA } from "@/data/resume";
import { Container } from "@/components/ui/container";
import { SkillPill } from "@/components/section/skill-pill";
import { useSkillsPlayground } from "@/hooks/useSkillsPlayground";

export function SkillsSection() {
  const playgroundRef = useRef<HTMLDivElement>(null);

  // Initialize GSAP Draggable and physics for the playground
  useSkillsPlayground(playgroundRef);

  const playgroundHeight = calculatePlaygroundHeight(DATA.skills.length);

  return (
    <Container id="skills" className="py-16 md:py-24 lg:py-32 overflow-hidden">
      <div className="flex flex-col gap-10 md:gap-16">
        <div className="flex flex-col gap-6 md:gap-8">
          <p data-reveal="ui" className="text-lg md:text-xl font-medium text-muted-foreground">
            Keahlian
          </p>
          <h2 data-reveal="heading" className="text-[clamp(2.5rem,6vw,5.5rem)] font-sans font-semibold tracking-[-0.04em] text-foreground leading-[1] md:max-w-[95%]">
            Tools dan Framework yang selalu saya gunakan.
          </h2>
        </div>

        {/* Interactive Playground Canvas */}
        <div
          ref={playgroundRef}
          className="relative w-full bg-[#0a0a0a] rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl transition-all duration-300"
          style={{ height: `${playgroundHeight}px` }}
        >
          {DATA.skills.map((skill) => (
            <SkillPill
              key={skill.name}
              name={skill.name}
              icon={skill.icon}
              mass={(skill as any).mass} // Cast to any since type definitions aren't explicitly exported in resume.tsx
              className="skill-pill" // Required for the GSAP hook selector
            />
          ))}
        </div>
      </div>
    </Container>
  );
}

// Dynamic height calculation based on skill count guidelines
function calculatePlaygroundHeight(skillCount: number): number {
  if (skillCount <= 10) {
    return 440; // Small collection
  } else if (skillCount <= 16) {
    return 520; // Medium collection
  } else if (skillCount <= 24) {
    return 600; // Large collection
  } else {
    // Extra large: expand naturally, capping at 750px
    return Math.min(750, 600 + (skillCount - 24) * 15);
  }
}
