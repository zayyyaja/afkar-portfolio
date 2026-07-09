"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore, useRef } from "react";
import { MoonIcon, SunIcon } from "@radix-ui/react-icons";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function useIsMounted() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

export function AnimatedThemeToggler({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const isMounted = useIsMounted();
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleToggle = () => {
    const button = buttonRef.current;
    if (!button) return;

    const rect = button.getBoundingClientRect();
    // Titik asal lingkaran = tengah tombol
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    // Hitung radius maksimal supaya lingkaran menutupi seluruh layar
    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const nextTheme = theme === "dark" ? "light" : "dark";

    // Cek apakah browser support View Transition API
    if (!document.startViewTransition) {
      setTheme(nextTheme);
      return;
    }

    // Inject CSS custom property untuk posisi dan radius lingkaran
    document.documentElement.style.setProperty("--circle-x", `${x}px`);
    document.documentElement.style.setProperty("--circle-y", `${y}px`);
    document.documentElement.style.setProperty("--circle-radius", `${maxRadius}px`);

    document.startViewTransition(() => {
      setTheme(nextTheme);
    });
  };

  if (!isMounted) {
    return (
      <Button
        type="button"
        variant="link"
        size="icon"
        className={cn(className)}
        disabled
      >
        <SunIcon className="h-full w-full" />
      </Button>
    );
  }

  return (
    <Button
      ref={buttonRef}
      type="button"
      variant="link"
      size="icon"
      className={cn(className)}
      onClick={handleToggle}
    >
      {theme === "dark" ? (
        <MoonIcon className="h-full w-full" />
      ) : (
        <SunIcon className="h-full w-full" />
      )}
    </Button>
  );
}