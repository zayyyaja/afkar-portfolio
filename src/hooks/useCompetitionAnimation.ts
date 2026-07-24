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
    const numberOfMilestones = cards.length;
    if (numberOfMilestones === 0) return;

    // 1. Dynamic DOM Measurements
    const getMeasurements = () => {
      const vh = window.innerHeight;

      // Measure max rendered card height directly from DOM elements
      let maxCardHeight = 0;
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        if (rect.height > maxCardHeight) {
          maxCardHeight = rect.height;
        }
      });
      const cardHeight = maxCardHeight || 500;

      // Card 1 must be perfectly visually centered in the viewport before pinning starts.
      // We calculate the initial Y offset relative to the viewport center.
      const cardCenterTop = Math.max(0, (vh - cardHeight) / 2);

      // Calculate dynamic stackOffset so cards stack with uniform vertical spacing
      // We ensure the final card still fits within the viewport bottom
      const availableBottomSpace = vh - cardCenterTop - cardHeight - 24; // 24px safety margin at bottom
      const maxOffsetForFit = numberOfMilestones > 1 ? availableBottomSpace / (numberOfMilestones - 1) : 32;
      const stackOffset = Math.max(12, Math.min(32, Math.floor(maxOffsetForFit > 0 ? maxOffsetForFit : 28)));

      // Container height required for full dynamic card stack
      const cardsContainerHeight = cardHeight + (numberOfMilestones - 1) * stackOffset;

      // Dynamic scroll distances per card: Reading Zone (dead zone) and Transition Zone
      // Reduced by ~45-50% to prevent excessive wheel scrolling
      const scrollPerReadingZone = vh * 0.45;  // Distance user scrolls while card is still for reading
      const scrollPerTransition = vh * 0.45;   // Distance user scrolls during stacking transition
      const totalScrollDistance = numberOfMilestones * scrollPerReadingZone + (numberOfMilestones - 1) * scrollPerTransition;

      return {
        vh,
        cardHeight,
        cardCenterTop,
        stackOffset,
        cardsContainerHeight,
        totalScrollDistance,
        scrollPerReadingZone,
        scrollPerTransition,
      };
    };

    const initial = getMeasurements();

    // Dynamically apply container height in DOM
    if (cardsContainerRef.current) {
      cardsContainerRef.current.style.height = `${initial.cardsContainerHeight}px`;
    }

    // Setup initial card positions
    gsap.set(cards, {
      transformOrigin: "top center",
      clearProps: "y,scale,opacity,filter",
    });

    // Card 0 starts at top resting position (y = 0)
    gsap.set(cards[0], {
      y: 0,
      scale: 1,
      opacity: 1,
      filter: "blur(0px) brightness(100%)",
      zIndex: 10,
    });

    // Subsequent cards pushed below viewport
    if (numberOfMilestones > 1) {
      cards.slice(1).forEach((c, idx) => {
        gsap.set(c, {
          y: initial.vh * 1.2,
          scale: 1,
          opacity: 1,
          filter: "blur(0px) brightness(100%)",
          zIndex: idx + 11,
        });
      });
    }

    // 2. Master Timeline with Dynamic ScrollTrigger
    // Pin activates the exact moment Card 1 reaches the vertical center of the viewport
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: cardsContainerRef.current,
        start: () => `top ${getMeasurements().cardCenterTop}px`,
        end: () => "+=" + getMeasurements().totalScrollDistance,
        // Pin only the cards container so the header scrolls away out of view
        pin: true,
        pinSpacing: true,
        scrub: 1.5, // Increased scrub for momentum and inertia
        invalidateOnRefresh: true,
        anticipatePin: 1,
      },
    });

    const SCALE_DECAY = 0.035; // 3.5% scale reduction per stacked card depth
    const MIN_SCALE = 0.86;
    const READING_ZONE_DUR = 1.0;  // Timeline duration for Reading Zone (Dead Zone)
    const TRANSITION_DUR = 1.0;    // Timeline duration for Stacking Transition

    // STATE 1: Card 0 Reading Zone (Dead Zone)
    // Card 0 remains completely still in full view before Card 1 begins moving
    tl.to({}, { duration: READING_ZONE_DUR });

    // STATE 2: Loop per subsequent card (Transition -> Reading Zone)
    for (let i = 1; i < numberOfMilestones; i++) {
      const card = cards[i];
      const prevCards = cards.slice(0, i);
      const label = `card${i}In`;

      tl.addLabel(label);

      // STACK PHASE: Current card slides up to its dynamic stacked position (i * stackOffset)
      tl.to(
        card,
        {
          y: () => i * getMeasurements().stackOffset,
          scale: 1,
          filter: "blur(0px) brightness(100%)",
          duration: TRANSITION_DUR,
          ease: "power3.out", // Smoother easing
        },
        label
      );

      // Previous cards scale down and gain subtle depth blur/brightness reduction
      prevCards.forEach((prevCard, pIndex) => {
        const depth = i - pIndex;
        const targetScale = Math.max(MIN_SCALE, 1 - depth * SCALE_DECAY);
        const targetBlur = Math.min(2.5, depth * 0.5);
        const targetBrightness = Math.max(85, 100 - depth * 3);

        tl.to(
          prevCard,
          {
            y: () => pIndex * getMeasurements().stackOffset,
            scale: targetScale,
            filter: `blur(${targetBlur}px) brightness(${targetBrightness}%)`,
            duration: TRANSITION_DUR,
            ease: "power3.out", // Smoother easing
          },
          `${label}+=${depth * 0.04}` // Subtle stagger overlap for continuous feel
        );
      });

      // READING ZONE (DEAD ZONE) FOR CARD i
      // Card i has arrived and now remains completely still in full view for reading
      tl.to({}, { duration: READING_ZONE_DUR });
    }

    // 4. Lifecycle Listeners for ScrollTrigger Refresh
    const handleRefresh = () => {
      const m = getMeasurements();
      if (cardsContainerRef.current) {
        cardsContainerRef.current.style.height = `${m.cardsContainerHeight}px`;
      }
      ScrollTrigger.refresh();
    };

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        handleRefresh();
      });
      if (sectionRef.current) resizeObserver.observe(sectionRef.current);
      if (cardsContainerRef.current) resizeObserver.observe(cardsContainerRef.current);
    }

    window.addEventListener("resize", handleRefresh);

    if (typeof document !== "undefined" && document.fonts) {
      document.fonts.ready.then(handleRefresh);
    }

    const imgs = cardsContainerRef.current?.querySelectorAll("img");
    imgs?.forEach((img) => {
      if (!img.complete) {
        img.addEventListener("load", handleRefresh, { once: true });
      }
    });

    return () => {
      if (resizeObserver) resizeObserver.disconnect();
      window.removeEventListener("resize", handleRefresh);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, { scope: sectionRef, dependencies: [competitions] });
}

