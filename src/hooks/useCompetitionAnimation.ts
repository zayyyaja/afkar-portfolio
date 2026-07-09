import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface UseCompetitionAnimationProps {
  sectionRef: React.RefObject<HTMLDivElement | null>;
  headerRef: React.RefObject<HTMLDivElement | null>;
  cardsContainerRef: React.RefObject<HTMLDivElement | null>;
  competitions: readonly any[];
}

export function useCompetitionAnimation({
  sectionRef,
  headerRef,
  cardsContainerRef,
  competitions,
}: UseCompetitionAnimationProps) {
  useGSAP(() => {
    if (!sectionRef.current || !headerRef.current || !cardsContainerRef.current) return;

    const cards = gsap.utils.toArray('.competition-absolute-card') as HTMLElement[];
    if (cards.length === 0) return;

    // 1. Initial Setup
    // Card 1 starts at its normal position in the container.
    // Other cards are pushed far below the viewport so they aren't visible during natural scroll.
    gsap.set(cards, { transformOrigin: "top center", clearProps: "y,scale,opacity,filter" });
    gsap.set(cards[0], { y: 0, scale: 1 });
    if (cards.length > 1) {
      gsap.set(cards.slice(1), { y: "120vh", scale: 1 });
    }

    // 2. Master Stacking Timeline
    // We pin the cards container ONLY when it reaches the center of the viewport.
    // This allows the header to naturally scroll away and Card 1 to perfectly center itself first.
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: cardsContainerRef.current,
        start: "center center", 
        end: () => "+=" + ((cards.length - 1) * window.innerHeight * 0.8), 
        pin: sectionRef.current, // Pin the entire section so the background and next section stay put
        scrub: 1,
        invalidateOnRefresh: true, // Recalculate heights on resize
        anticipatePin: 1,
      }
    });

    const STACK_OFFSET = 35;
    const MIN_SCALE = 0.92; // Slightly smaller to accommodate the shift
    const SHIFT_UP = -15; // Shift previous cards upward slightly as requested

    for (let i = 1; i < cards.length; i++) {
      const card = cards[i];
      const prevCards = cards.slice(0, i);
      
      const label = `card${i}In`;
      tl.addLabel(label);

      // Current card slides up from 120vh to its stacked position
      tl.to(card, {
        y: i * STACK_OFFSET,
        duration: 1,
        ease: "power2.out",
      }, label);

      // Previous cards scale down and shift upward
      prevCards.forEach((prevCard, pIndex) => {
        const depth = i - pIndex; 
        const scaleDecay = 0.04; // 4% per layer for clearer distinction
        const targetScale = Math.max(MIN_SCALE, 1 - (depth * scaleDecay));
        
        // Base y position for the previous card plus an upward shift
        const baseY = pIndex * STACK_OFFSET;
        const targetY = baseY + (depth * SHIFT_UP);

        tl.to(prevCard, {
          scale: targetScale,
          y: targetY,
          duration: 1,
          ease: "power2.out",
        }, label);
      });
      
      // Pause for reading
      tl.to({}, { duration: 0.2 });
    }

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, { scope: sectionRef, dependencies: [competitions] });
}
