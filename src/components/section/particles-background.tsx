"use client";

import { useSyncExternalStore } from "react";
import { Particles } from "@/components/magicui/particles";

function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getThemeColor() {
  return document.documentElement.classList.contains("dark")
    ? "#ffffff"
    : "#000000";
}

function useParticleColor() {
  return useSyncExternalStore(
    subscribe,
    getThemeColor,
    () => "#000000"
  );
}

export function ParticlesBackground() {
  const color = useParticleColor();

  return (
    <Particles
      className="fixed inset-0 z-0 pointer-events-none"
      quantity={150}
      ease={80}
      color={color}
      staticity={20}  
      refresh
    />
  );
}