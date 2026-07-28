import { SectionShell } from "@/components/collections/section-shell";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQS = [
  {
    question: "How do I place an order?",
    answer:
      "Message us on WhatsApp with the piece you're eyeing, or just tell us what you're looking for. We'll confirm availability, pricing and next steps in the same conversation — no account, no checkout.",
  },
  {
    question: "Do you ship, or is it pickup only?",
    answer:
      "Both — tell us where you are and we'll go over delivery or a showroom viewing when you reach out on WhatsApp.",
  },
  {
    question: "Not sure which scent is right for me?",
    answer:
      "That's what the conversation is for. Tell us what you usually wear, or what you're drawn to, and we'll help you narrow it down before you commit.",
  },
  {
    question: "Can I exchange or return a fragrance?",
    answer:
      "Message us — we handle it case by case, and we'd rather sort it out with you directly than hide behind a policy page.",
  },
  {
    question: "Is every fragrance shown here in stock?",
    answer:
      "The edit reflects what's currently in the cabinet. If something's out, we'll say so upfront and can often source it.",
  },
];

export function PerfumeFAQ() {
  return (
    <SectionShell eyebrow="Good to Know" title="Frequently Asked" glow={false}>
      <Accordion className="mx-auto max-w-2xl gap-1 divide-y divide-border border-y border-border">
        {FAQS.map((faq) => (
          <AccordionItem key={faq.question} value={faq.question} className="px-1 not-last:border-b-0">
            <AccordionTrigger className="py-6 font-display text-base text-ink hover:no-underline sm:text-lg **:data-[slot=accordion-trigger-icon]:text-gold-dark">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="pb-6 text-[14.5px] leading-relaxed text-muted-foreground">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </SectionShell>
  );
}
