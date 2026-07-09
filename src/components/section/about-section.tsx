"use client";

import { Container } from "@/components/ui/container";
import { DATA } from "@/data/resume";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Markdown from "react-markdown";

export default function AboutSection() {
  const firstName = DATA.name.split(" ")[0];

  return (
    <Container id="about" className="pt-16 pb-16 md:pt-24 md:pb-24 lg:pt-28 lg:pb-28 flex flex-col gap-10 md:gap-14 lg:gap-16">

      {/* Top Part: Large Statement (Image Reference 2) */}
      <div>
        <p data-reveal="ui" className="mb-6 text-base md:text-lg lg:text-xl font-semibold text-muted-foreground">
          About
        </p>
        <h2 data-reveal="heading" className="text-[clamp(2.5rem,5vw,4.5rem)] font-sans font-semibold leading-[1.05] tracking-tighter text-foreground max-w-[1440px]">
          Cuma orang biasa yang hobi <span className="text-muted-foreground">ngoding</span>, dan suka ikut lomba 😆
        </h2>
      </div>

      {/* Bottom Part: Personal Profile (Image Reference 1) */}
      <div className="max-w-3xl">

        <div data-reveal="paragraph" className="prose prose-lg text-muted-foreground mb-8 leading-relaxed text-pretty prose-a:text-foreground prose-a:underline-offset-4 hover:prose-a:text-foreground/80 hover:prose-a:underline-offset-8 prose-a:transition-all prose-a:duration-300">
          <Markdown>{DATA.summary}</Markdown>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <Button asChild variant="outline" className="rounded-full px-6 py-5 flex items-center gap-2 border-border shadow-sm">
            <Link href="https://drive.google.com/file/d/1hrAuNxiou3m7ID7m6-nS3S_-6IMIjHEV/view?usp=drive_link" target="_blank">
              <span data-reveal="ui">Lihat CV</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </Button>

          <Button asChild className="rounded-full px-8 py-5 shadow-sm">
            <Link href={`mailto:${DATA.contact.email}`}>
              <span data-reveal="ui">Mau Kenalan?</span>
            </Link>
          </Button>
        </div>
      </div>

    </Container>
  );
}
