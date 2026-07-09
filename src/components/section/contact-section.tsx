"use client";

import React from "react";
import Link from "next/link";
import { DATA } from "@/data/resume";
import { Container } from "@/components/ui/container";

export default function ContactSection() {
  const currentYear = new Date().getFullYear();
  const nextYear = currentYear + 1;
  const firstName = DATA.name.split(" ")[0];

  return (
    <section id="contact" className="relative w-full h-screen bg-background flex flex-col justify-between overflow-hidden pt-8 md:pt-12">
       <Container className="flex-1 flex flex-col w-full h-full">
         
         {/* Main Content: Navigation Links Grid */}
         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12 md:gap-16 w-full max-w-4xl">
            {/* ABOUT Column */}
            <div className="flex flex-col gap-6">
               <span className="text-sm font-semibold text-muted-foreground uppercase tracking-widest">Tentang</span>
               <div className="flex flex-col gap-4">
                  <Link href="/" className="text-base font-medium text-foreground hover:text-muted-foreground transition-colors">Beranda</Link>
                  <Link href="#about" className="text-base font-medium text-foreground hover:text-muted-foreground transition-colors">Tentang</Link>
                  <Link href="#projects" className="text-base font-medium text-foreground hover:text-muted-foreground transition-colors">Proyek</Link>
                  <Link href="#experience" className="text-base font-medium text-foreground hover:text-muted-foreground transition-colors">Pengalaman</Link>
               </div>
            </div>

            {/* SOCIALS Column */}
            <div className="flex flex-col gap-6">
               <span className="text-sm font-semibold text-muted-foreground uppercase tracking-widest">Sosial</span>
               <div className="flex flex-col gap-4">
                  {Object.entries(DATA.contact.social).filter(([_, social]) => social.navbar).map(([name, social]) => (
                     <Link 
                       key={name} 
                       href={social.url} 
                       target="_blank" 
                       className="text-base font-medium text-foreground hover:text-muted-foreground transition-colors"
                     >
                        {name}
                     </Link>
                  ))}
               </div>
            </div>

            {/* MORE Column */}
            <div className="flex flex-col gap-6">
               <span className="text-sm font-semibold text-muted-foreground uppercase tracking-widest">Lainnya</span>
               <div className="flex flex-col gap-4">
                  <Link href="#skills" className="text-base font-medium text-foreground hover:text-muted-foreground transition-colors">Keahlian</Link>
                  <a href={`mailto:${DATA.contact.email}`} className="text-base font-medium text-foreground hover:text-muted-foreground transition-colors">Kontak</a>
               </div>
            </div>
         </div>
       </Container>

       {/* Bottom Massive Typography */}
       <div className="w-full relative px-6 md:px-16 lg:px-24 flex items-end justify-between overflow-hidden mt-auto">
          <h1 className="text-[17vw] leading-[0.75] font-semibold tracking-tighter text-foreground -mb-[1vw]">
             Portofolio
          </h1>
          <div className="flex flex-col text-sm text-foreground font-medium mb-[2vw] text-right shrink-0 ml-4">
             <span>&copy; {currentYear}-{nextYear}</span>
             <span className="capitalize">{firstName}</span>
          </div>
       </div>
    </section>
  );
}
