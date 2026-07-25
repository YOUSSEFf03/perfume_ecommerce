import { SectionShell } from "@/components/collections/section-shell";

const TIPS = [
  {
    title: "Build in Thin Layers",
    body: "One light pass of foundation, set, then assess. It's easier to add coverage than to take it away.",
  },
  {
    title: "Blend Before You Judge",
    body: "Color looks strongest the moment it's applied. Blend it out fully before deciding a shade is wrong.",
  },
  {
    title: "Warm Products Between Fingers",
    body: "Cream and balm formulas melt into skin far more naturally once warmed slightly before applying.",
  },
];

export function MakeupTips() {
  return (
    <SectionShell eyebrow="Notes on Application" title="Beauty Tips" glow={false}>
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
