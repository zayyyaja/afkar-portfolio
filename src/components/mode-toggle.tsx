"use client";

import { Button } from "@/components/ui/button";
import { MoonIcon, SunIcon } from "@radix-ui/react-icons";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { useSyncExternalStore } from "react";

// Solusi tanpa setState di dalam useEffect
function useIsMounted() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

export function ModeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const isMounted = useIsMounted();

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
      type="button"
      variant="link"
      size="icon"
      className={cn(className)}
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      {theme === "dark" ? (
        <MoonIcon className="h-full w-full" />
      ) : (
        <SunIcon className="h-full w-full" />
      )}
    </Button>
  );
}