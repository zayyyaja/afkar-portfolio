"use client";

import { DATA } from "@/data/resume";
import { SectionHeader } from "@/components/ui/section-header";
import { Container } from "@/components/ui/container";
import { EducationCard } from "@/components/ui/education-card";

export function EducationSection() {
  return (
    <Container id="education" className="py-16 md:py-24 lg:py-32">
      <div className="flex flex-col gap-12">
        <SectionHeader
          eyebrow="Pendidikan"
          title="Riwayat Pendidikan."
          description="Berikut adalah riwayat pendidikan formal yang pernah saya jalani, berfokus pada bidang pemrograman, pengembangan website, analisis data, serta aktif mengikuti berbagai kompetisi, bootcamp."
        />
        <div className="grid grid-cols-1 gap-12 md:gap-16">
          {DATA.education.map((education) => (
            <EducationCard
              key={education.school}
              school={education.school}
              degree={education.degree}
              href={education.href}
              start={education.start}
              end={education.end}
              logoUrl={education.logoUrl}
            />
          ))}
        </div>
      </div>
    </Container>
  );
}
