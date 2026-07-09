"use client";

import { motion } from "framer-motion";
import {
  CalendarDays,
  ExternalLink,
  Award,
  BadgeCheck,
} from "lucide-react";

const achievements = [
  {
    title: "Frontend Web Development",
    label: "Certification",
    description:
      "Completed an intensive frontend development program focused on building responsive and modern web applications using React and Next.js.",
    date: "2024",
    badge: "Certified",
    image: "/certificates/certificate-1.png",
    link: "#",
  },
  {
    title: "UI/UX Design Mastery",
    label: "Achievement",
    description:
      "Designed modern and intuitive interfaces with strong visual hierarchy, accessibility principles, and smooth user experiences.",
    date: "2024",
    badge: "Top Project",
    image: "/certificates/certificate-2.png",
    link: "#",
  },
  {
    title: "Fullstack Engineering",
    label: "Certification",
    description:
      "Built scalable fullstack applications with authentication systems, APIs, dashboards, and database integration.",
    date: "2023",
    badge: "Professional",
    image: "/certificates/certificate-3.png",
    link: "#",
  },
];

export function HackathonsSection() {
  return (
    <section
      id="competition"
      className="relative overflow-hidden py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20 flex flex-col gap-4 md:max-w-3xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            Competition
          </p>

          <h2 className="text-4xl font-extrabold tracking-[-0.045em] text-foreground md:text-6xl lg:text-7xl">
            Competition and achievements.
          </h2>

          <p className="max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
            A collection of certifications, experiences, and achievements
            that shaped my journey as a modern fullstack developer.
          </p>
        </motion.div>

        <div className="space-y-24">
          {achievements.map((item, index) => {
            const reverse = index % 2 !== 0;

            return (
              <div
                key={item.title}
                className={`grid items-center gap-10 rounded-3xl border border-border bg-card/70 p-6 shadow-sm backdrop-blur-xl md:p-8 lg:grid-cols-2 lg:gap-16 ${
                  reverse ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                {/* Content */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.1,
                  }}
                  className="max-w-xl"
                >
                  <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    {item.label}
                  </p>

                  <h3 className="text-3xl font-extrabold leading-tight tracking-[-0.04em] md:text-5xl">
                    {item.title}
                  </h3>

                  <p className="mt-6 text-base leading-7 text-muted-foreground md:text-lg">
                    {item.description}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-4 py-2 text-sm text-muted-foreground shadow-sm">
                      <CalendarDays className="h-4 w-4" />
                      {item.date}
                    </div>

                    <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-4 py-2 text-sm text-muted-foreground shadow-sm">
                      <BadgeCheck className="h-4 w-4 text-foreground" />
                      {item.badge}
                    </div>
                  </div>

                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-all hover:gap-3"
                  >
                    View Certificate
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </motion.div>

                {/* Floating Card */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.12,
                  }}
                  whileHover={{
                    y: -10,
                  }}
                  className="group relative mx-auto w-full max-w-md"
                >
                  <div className="absolute inset-0 rounded-3xl bg-foreground/[0.04] blur-3xl transition-all duration-500 group-hover:scale-105" />

                  <div className="relative overflow-hidden rounded-3xl border border-border bg-background/80 p-6 shadow-sm backdrop-blur-xl">
                    <div className="flex aspect-video items-center justify-center rounded-2xl border border-border bg-muted/40">
                      <div className="text-center">
                        <Award className="mx-auto mb-4 h-12 w-12 text-foreground" />

                        <p className="text-lg font-semibold">
                          {item.badge}
                        </p>

                        <p className="mt-1 text-sm text-muted-foreground">
                          {item.label}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
