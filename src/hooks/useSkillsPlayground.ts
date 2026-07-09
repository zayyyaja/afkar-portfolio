import { useEffect } from "react";
import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";

if (typeof window !== "undefined") {
  gsap.registerPlugin(Draggable, InertiaPlugin);
}

/**
 * Generates a deterministic, visually balanced initial composition.
 * No collision physics, no random scatter. Pure intentional design.
 */
export function generateInitialLayout(
  pills: HTMLElement[],
  containerWidth: number,
  containerHeight: number
): { x: number; y: number }[] {
  const borderPadding = 24;
  const isMobile = containerWidth < 768;
  const cols = isMobile ? 2 : Math.max(3, Math.floor(containerWidth / 180));
  
  const count = pills.length;
  const rows = Math.ceil(count / cols);
  
  const cellWidth = (containerWidth - borderPadding * 2) / cols;
  const cellHeight = (containerHeight - borderPadding * 2) / rows;
  
  return pills.map((pill, i) => {
    const colIndex = i % cols;
    const rowIndex = Math.floor(i / cols);
    const w = pill.offsetWidth || 150;
    const h = pill.offsetHeight || 60;
    
    const cellCenterX = borderPadding + colIndex * cellWidth + cellWidth / 2;
    const cellCenterY = borderPadding + rowIndex * cellHeight + cellHeight / 2;
    
    // Deterministic organic jitter for a handcrafted look
    const jitterX = Math.sin(i * 12.9898) * (cellWidth * 0.2);
    const jitterY = Math.cos(i * 78.233) * (cellHeight * 0.2);
    
    let x = cellCenterX + jitterX - w / 2;
    let y = cellCenterY + jitterY - h / 2;
    
    // Ensure they start fully inside the container boundaries
    x = Math.max(borderPadding, Math.min(containerWidth - w - borderPadding, x));
    y = Math.max(borderPadding, Math.min(containerHeight - h - borderPadding, y));
    
    return { x, y };
  });
}

/**
 * Initializes the soft-physics, design-driven sticker canvas.
 * Elements can be dragged anywhere, overlap naturally, and softly push others away if text overlaps.
 */
export function useSkillsPlayground(containerRef: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    if (typeof window === "undefined") return;
    
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;

    let draggables: globalThis.Draggable[] = [];

    // Iterative Global Solver for Zero Permanent Overlap
    const resolveAllOverlaps = (activeDraggable: globalThis.Draggable | null, allPills: HTMLElement[]) => {
      // Create a virtual state of all pills
      const state = allPills.map((pill) => {
        return {
          pill,
          x: gsap.getProperty(pill, "x") as number,
          y: gsap.getProperty(pill, "y") as number,
          w: pill.offsetWidth || 150,
          h: pill.offsetHeight || 60,
          mass: parseFloat(pill.getAttribute("data-mass") || "1"),
          isActive: activeDraggable ? pill === activeDraggable.target : false,
        };
      });

      const coreScale = 0.95;
      const minGap = 8; // 8px minimum gap to keep layout clean
      const iterations = 5; // Relax the system over multiple passes

      for (let iter = 0; iter < iterations; iter++) {
        for (let i = 0; i < state.length; i++) {
          for (let j = i + 1; j < state.length; j++) {
            const a = state[i];
            const b = state[j];

            const aCoreW = a.w * coreScale;
            const aCoreH = a.h * coreScale;
            const aCoreX = a.x + (a.w - aCoreW) / 2;
            const aCoreY = a.y + (a.h - aCoreH) / 2;

            const bCoreW = b.w * coreScale;
            const bCoreH = b.h * coreScale;
            const bCoreX = b.x + (b.w - bCoreW) / 2;
            const bCoreY = b.y + (b.h - bCoreH) / 2;

            const overlapX = Math.min(aCoreX + aCoreW, bCoreX + bCoreW) - Math.max(aCoreX, bCoreX) + minGap;
            const overlapY = Math.min(aCoreY + aCoreH, bCoreY + bCoreH) - Math.max(aCoreY, bCoreY) + minGap;

            if (overlapX > 0 && overlapY > 0) {
              // Overlap detected! Push apart along the shortest axis
              let pushX = 0;
              let pushY = 0;

              if (overlapX < overlapY) {
                const dir = (bCoreX + bCoreW / 2) > (aCoreX + aCoreW / 2) ? 1 : -1;
                pushX = overlapX * dir;
              } else {
                const dir = (bCoreY + bCoreH / 2) > (aCoreY + aCoreH / 2) ? 1 : -1;
                pushY = overlapY * dir;
              }

              // Distribute the push based on mass and active state
              const totalMass = a.mass + b.mass;
              const aRatio = a.isActive ? 0 : (b.isActive ? 1 : b.mass / totalMass);
              const bRatio = b.isActive ? 0 : (a.isActive ? 1 : a.mass / totalMass);

              // Apply a softening factor to the iterative push to prevent exploding
              const soften = 0.8;
              a.x -= pushX * aRatio * soften;
              a.y -= pushY * aRatio * soften;
              
              b.x += pushX * bRatio * soften;
              b.y += pushY * bRatio * soften;
            }
          }
        }
      }

      // Apply clamping and Tweening
      const padding = 24;
      state.forEach((s) => {
        if (s.isActive) return; // Don't tween the actively dragged item
        
        let newX = Math.max(padding, Math.min(container.clientWidth - s.w - padding, s.x));
        let newY = Math.max(padding, Math.min(container.clientHeight - s.h - padding, s.y));
        
        const currentX = gsap.getProperty(s.pill, "x") as number;
        const currentY = gsap.getProperty(s.pill, "y") as number;

        // Only tween if it moved significantly
        if (Math.abs(newX - currentX) > 0.5 || Math.abs(newY - currentY) > 0.5) {
          gsap.to(s.pill, {
            x: newX,
            y: newY,
            duration: 0.35,
            ease: "power2.out",
            overwrite: "auto",
          });
        }
      });
    };

    const initPlayground = () => {
      const pills = Array.from(container.querySelectorAll<HTMLElement>(".skill-pill"));
      if (pills.length === 0) return;

      // 1. Set initial handcrafted composition instantly
      const layout = generateInitialLayout(pills, container.clientWidth, container.clientHeight);

      pills.forEach((pill, i) => {
        gsap.set(pill, {
          x: layout[i].x,
          y: layout[i].y,
          zIndex: 1
        });
      });

      // 2. Initialize Draggable with Soft Physics
      draggables = Draggable.create(pills, {
        type: "x,y",
        bounds: container, 
        inertia: !reducedMotion, 
        edgeResistance: 0.8,
        delay: isTouchDevice ? 0.15 : 0, 
        
        onPress() {
          // Temporary elevation: Bring active pill to front
          gsap.set(this.target, { zIndex: 50 });
          
          if (!reducedMotion) {
            gsap.to(this.target, { 
              scale: 1.05, 
              duration: 0.2, 
              ease: "power2.out",
              overwrite: "auto"
            });
          }
        },
        
        onDrag(this: globalThis.Draggable) {
          if (!reducedMotion) resolveAllOverlaps(this, pills);
        },
        
        onThrowUpdate(this: globalThis.Draggable) {
          if (!reducedMotion) resolveAllOverlaps(this, pills);
        },
        
        onRelease() {
          if (!reducedMotion) {
            gsap.to(this.target, { 
              scale: 1, 
              duration: 0.4, 
              ease: "bounce.out",
              overwrite: "auto" 
            });
            // Run one final resolution without an active draggable so it all perfectly settles
            resolveAllOverlaps(null, pills);
          }
        },
        
        onDragEnd() {
          if (!this.tween || !this.tween.isActive()) {
            gsap.set(this.target, { zIndex: 1 });
            if (!reducedMotion) resolveAllOverlaps(null, pills);
          }
        },
        
        onThrowComplete() {
          gsap.set(this.target, { zIndex: 1 });
          if (!reducedMotion) resolveAllOverlaps(null, pills);
        }
      });
    };

    const timeout = setTimeout(initPlayground, 100);

    return () => {
      clearTimeout(timeout);
      draggables.forEach((d) => d.kill());
    };
  }, [containerRef]);
}
