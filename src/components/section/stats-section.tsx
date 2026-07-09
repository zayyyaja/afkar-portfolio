import BlurFade from "@/components/magicui/blur-fade";
import { NumberTicker } from "@/components/magicui/number-ticker";

const BLUR_FADE_DELAY = 0.04;

const stats = [
  {
    value: 20,
    label: "Proyek Dikerjakan",
    suffix: "+",
  },
  {
    value: 10,
    label: "Kompetisi Diikuti",
    suffix: "+",
  },
  {
    value: 15,
    label: "Pelatihan Diikuti",
    suffix: "+",
  },
  {
    value: 500,
    label: "Dampak Dirasakan",
    suffix: "+",
  },
];

export default function StatsSection() {
  return (
    <section id="stats">
      <BlurFade delay={BLUR_FADE_DELAY * 4.5}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <BlurFade key={stat.label} delay={BLUR_FADE_DELAY * 4.5 + index * 0.1}>
              <div className="flex flex-col items-center justify-center gap-2 p-6 rounded-2xl border border-border/50 bg-background/10 backdrop-blur-sm text-center">
                <div className="flex items-end gap-1">
                  <NumberTicker
                    value={stat.value}
                    delay={0.5 + index * 0.1}
                    className="text-4xl font-bold text-foreground"
                  />
                  <span className="text-2xl font-bold text-foreground mb-0.5">
                    {stat.suffix}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground font-medium">
                  {stat.label}
                </p>
              </div>
            </BlurFade>
          ))}
        </div>
      </BlurFade>
    </section>
  );
}