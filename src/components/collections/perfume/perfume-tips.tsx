import { SectionShell } from "@/components/collections/section-shell";

const TIPS = [
  {
    title: "Pulse Points, Not Air",
    body: "Wrists, the base of the throat, behind the ears — warmth is what carries a scent through the day. Spraying into the air just wastes it.",
  },
  {
    title: "Layer With Restraint",
    body: "A mist over a parfum extends both, but stop at two. Fragrance builds on skin over minutes — give it time before deciding it's too much.",
  },
  {
    title: "Keep It Out of Light",
    body: "Heat and sunlight break a fragrance down within weeks. A drawer or box outlasts a sunlit shelf by years.",
  },
];

export function PerfumeTips() {
  return (
    <SectionShell eyebrow="Notes on Wearing" title="Perfume Tips" glow={false}>
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-8">
        {TIPS.map((tip, i) => (
          <div key={tip.title} className="border-t border-border pt-6">
            <span className="font-display text-2xl text-gold-dark">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-3 font-display text-lg text-ink">{tip.title}</h3>
            <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{tip.body}</p>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
