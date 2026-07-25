import { SectionShell } from "@/components/collections/section-shell";

const POINTS = [
  { title: "18k Gold Vermeil", body: "Thick gold plating over sterling silver — substantial enough to wear daily for years." },
  { title: "Hand-Finished", body: "Every clasp and setting is checked and polished by hand before it leaves the workshop." },
  { title: "Tarnish-Resistant", body: "Sterling silver base and thick plating mean these pieces hold up to daily wear, water included." },
];

export function JewelryCraftsmanship() {
  return (
    <SectionShell eyebrow="Craftsmanship" title="Built to Be Worn" dark glow={false}>
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-8">
        {POINTS.map((point, i) => (
          <div key={point.title} className="border-t border-ivory/10 pt-6">
            <span className="font-display text-2xl text-gold-light">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-3 font-display text-lg text-ivory">{point.title}</h3>
            <p className="mt-2 text-[13.5px] leading-relaxed text-ivory/60">{point.body}</p>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
