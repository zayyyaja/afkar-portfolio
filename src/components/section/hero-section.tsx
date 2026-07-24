"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { TextPlugin } from "gsap/TextPlugin";
import { Container } from "@/components/ui/container";

gsap.registerPlugin(useGSAP, TextPlugin);
import { DATA } from "@/data/resume";

const Lanyard = dynamic(() => import("@/components/magicui/lanyard"), {
  ssr: false,
});

// useLayoutEffect memicu koreksi breakpoint sebelum browser sempat
// menggambar frame pertama, jadi tidak ada versi "salah tebak" yang
// sempat terlihat lalu diganti (mencegah kedipan/lanyard reset ulang).
// Di server, fallback ke useEffect biasa karena useLayoutEffect butuh window.
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);

  useIsomorphicLayoutEffect(() => {
    const mediaQuery = window.matchMedia(query);
    const updateMatches = () => setMatches(mediaQuery.matches);

    updateMatches();
    mediaQuery.addEventListener("change", updateMatches);

    return () => mediaQuery.removeEventListener("change", updateMatches);
  }, [query]);

  return matches;
}

function useReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);

    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  return prefersReducedMotion;
}

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const typingRef = useRef<HTMLSpanElement>(null);
  const lanyardRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const bgTextRef = useRef<HTMLHeadingElement>(null);
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const elements = [
        headerRef.current,
        textRef.current,
        bgTextRef.current,
      ].filter(Boolean);

      if (prefersReducedMotion) {
        gsap.set([...elements, lanyardRef.current], {
          clearProps: "transform",
          opacity: 1,
        });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        elements,
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.25, stagger: 0.12 }
      );

      if (lanyardRef.current) {
        tl.fromTo(
          lanyardRef.current,
          { y: isDesktop ? -120 : 24, rotate: isDesktop ? -4 : 0, opacity: 0 },
          { y: 0, rotate: 0, opacity: 1, duration: 1, ease: "expo.out" },
          "-=1.1"
        );
      }

      const onMouseMove = (event: MouseEvent) => {
        const x = event.clientX / window.innerWidth - 0.5;
        const y = event.clientY / window.innerHeight - 0.5;

        gsap.to(textRef.current, {
          x: -x * 4,
          y: -y * 3,
          duration: 0.9,
          ease: "power2.out",
          overwrite: "auto",
        });

        gsap.to(bgTextRef.current, {
          x: x * 7,
          y: y * 5,
          duration: 1.2,
          ease: "power2.out",
          overwrite: "auto",
        });

        gsap.to(lanyardRef.current, {
          x: x * 14,
          y: y * 10,
          rotate: x * 1.2,
          duration: 1.1,
          ease: "power2.out",
          overwrite: "auto",
        });
      };

      window.addEventListener("mousemove", onMouseMove, { passive: true });

      return () => window.removeEventListener("mousemove", onMouseMove);
    },
    { dependencies: [isDesktop, prefersReducedMotion], scope: containerRef }
  );

  useGSAP(
    () => {
      if (prefersReducedMotion || !typingRef.current) return;

      const words = [
        "Fawwaz Imtiyazul Afkar",
        "UI/UX Enthusiast",
        "Backend Developer",
      ];
      const tl = gsap.timeline({ repeat: -1 });

      words.forEach((word) => {
        tl.to(typingRef.current, {
          duration: Math.max(word.length * 0.08, 0.5),
          text: word,
          ease: "none",
        })
          .to({}, { duration: 1.5 })
          .to(typingRef.current, {
            duration: Math.max(word.length * 0.04, 0.3),
            text: "",
            ease: "none",
          });
      });

      return () => {
        tl.kill();
      };
    },
    { dependencies: [prefersReducedMotion], scope: textRef }
  );

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-background text-foreground"
    >
      <header
        ref={headerRef}
        className="relative z-50 mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 py-8 md:px-16 lg:px-24"
      >
        <div
          data-reveal="ui"
          className="font-sans text-3xl font-semibold tracking-tighter"
        >
          {DATA.name.split(" ")[0].toLowerCase()}
        </div>
      </header>

      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center overflow-hidden">
        <h1
          ref={bgTextRef}
          data-reveal="ui"
          className="select-none font-sans text-[clamp(12rem,50vw,70rem)] font-black leading-none tracking-tighter text-foreground/[0.015]"
        >
          {DATA.name.split(" ")[0].toLowerCase()}
        </h1>
      </div>

      {!isDesktop ? (
        <div
          ref={lanyardRef}
          className="pointer-events-none mt-6 h-[340px] w-full overflow-hidden"
          aria-hidden="true"
        >
          <Lanyard
            position={[0, 0, 30]}
            gravity={[0, -40, 0]}
            fov={20}
            frontImage="/Me.png"
            imageFit="cover"
            lanyardImage="/assets/lanyard/lanyard.png"
            lanyardWidth={0.8}
          />
        </div>
      ) : null}

      {isDesktop ? (
        // Container full-width & full-height (bukan cuma kolom kanan) supaya
        // kartu bisa di-drag ke mana pun tanpa pernah terpotong batas kotak.
        // Posisi visual "di kanan" dijaga lewat prop anchorX (offset 3D),
        // bukan lewat lebar CSS-nya.
        <div
          ref={lanyardRef}
          className="pointer-events-none absolute inset-0 z-40"
          aria-hidden="true"
        >
          <Lanyard
            position={[0, 0, 16]}
            gravity={[0, -40, 0]}
            fov={20}
            anchorX={3}
            frontImage="/Me.png"
            imageFit="cover"
            lanyardImage="/assets/lanyard/lanyard.png"
            lanyardWidth={0.8}
          />
        </div>
      ) : null}

      <div className="pointer-events-none relative z-30 flex w-full flex-grow flex-col justify-end pb-10 md:pb-16 lg:pb-24">
        <Container className="pointer-events-auto flex w-full flex-col items-start gap-10 md:gap-16 lg:gap-20">
          <div className="flex w-full flex-col md:max-w-[800px]" ref={textRef}>
            {prefersReducedMotion ? (
              <h2
                data-reveal="hero-heading"
                className="font-sans text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-none tracking-tighter"
              >
                Halo 👋, I&apos;m <br />
                <span className="text-foreground">Fawwaz Imtiyazul Afkar</span>
              </h2>
            ) : (
              <>
                <style>{`
                  @keyframes cursor-blink {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0; }
                  }
                  .animate-cursor-blink {
                    animation: cursor-blink 1s step-end infinite;
                  }
                `}</style>
                <h2
                  data-reveal="hero-heading"
                  className="font-sans text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-none tracking-tighter"
                >
                  Halo 👋, I&apos;m <br />
                  <span ref={typingRef} aria-hidden="true" className="text-foreground"></span>
                  <span aria-hidden="true" className="animate-cursor-blink font-light text-muted-foreground">|</span>
                </h2>
                <p className="sr-only">
                  Hai, I&apos;m Fawwaz Imtiyazul Afkar.
                </p>
              </>
            )}
          </div>

          <div
            data-reveal="ui"
            className="text-xs font-semibold uppercase tracking-wider text-muted-foreground opacity-60"
          >
            Gulir
          </div>
        </Container>
      </div>
    </section>
  );
}