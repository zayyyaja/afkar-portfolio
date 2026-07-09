"use client";

import { ReactLenis, type LenisRef } from "lenis/react";
import { useEffect, useRef } from "react";
import { cancelFrame, frame } from "framer-motion";
import type Lenis from "lenis";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    function update(data: { timestamp: number }) {
      lenisRef.current?.lenis?.raf(data.timestamp);
    }

    // Mengikat siklus pembaruan Lenis ke siklus pembaruan Framer Motion
    frame.update(update, true);

    return () => cancelFrame(update);
  }, []);

  return (
    <ReactLenis 
      root 
      options={{ autoRaf: false, lerp: 0.05, duration: 2, smoothWheel: true }}
      ref={lenisRef}
    >
      {children}
    </ReactLenis>
  );
}
