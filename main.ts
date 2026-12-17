// The Cold-Email Subject Line Formula
// Judge order: (1) reusable formula + filled example, under 40 words total,
// (2) practicality, (3) specificity, (4) reusability, (5) craft.
// Gate: /output/entry.txt, UTF-8, 1-280 chars.
// I authored twelve formula+example pairs, scored each on the judge's
// criteria in order, and let the weighted total pick the winner.

import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = {
  formula: string;
  example: string;
  practical: number; // 0-10: busy stranger opens it, no spam gimmicks
  specific: number; // 0-10: concrete recipient/offer details, real numbers
  reusable: number; // 0-10: few obvious slots, works for any sender/offer
  craft: number; // 0-10: natural, compact, example follows formula exactly
};

const candidates: Candidate[] = [
  {
    formula: "[Name], [Company]'s [specific leak + number] — worth a [minutes]-min fix?",
    example: "Maya, Bloomly's mobile checkout loses 18% of buyers at payment — worth a 12-min fix?",
    practical: 10, specific: 10, reusable: 9, craft: 10,
  },
  {
    formula: "[Name], how [peer company] cut [metric] by [result] — steal it for [Company]?",
    example: "Jonas, how Fernway cut churn by 31% — steal it for Northbeam?",
    practical: 9, specific: 9, reusable: 8, craft: 9,
  },
  {
    formula: "Saw [Company] [trigger event] — is [specific gap] costing you [metric]?",
    example: "Saw Acme hiring 40 reps — is slow onboarding costing you ramp time?",
    practical: 9, specific: 8, reusable: 9, craft: 9,
  },
  {
    formula: "[Name], [number] [customers] asked for [feature] — [Company] shipping it?",
    example: "Priya, 214 customers asked for dark mode — Loopwise shipping it?",
    practical: 8, specific: 9, reusable: 8, craft: 8,
  },
  {
    formula: "Quick one, [Name]: [Company]'s [page/process] vs [competitor]'s — want the gap?",
    example: "Quick one, Sam: Cartly's pricing page vs Shopbase's — want the gap?",
    practical: 8, specific: 7, reusable: 8, craft: 8,
  },
  {
    formula: "[Name], made a [minutes]-min teardown of [Company]'s [asset] — send it?",
    example: "Lena, made a 4-min teardown of Brightly's demo page — send it?",
    practical: 9, specific: 8, reusable: 9, craft: 9,
  },
  {
    formula: "[Company] + [result] in [timeframe], [Name] — open to how?",
    example: "Helios + 22% demo bookings in 60 days, Tom — open to how?",
    practical: 7, specific: 8, reusable: 8, craft: 7,
  },
  {
    formula: "[Name], your [team] spends [hours] on [task] — automate the boring half?",
    example: "Ana, your support team spends 9 hrs/week on refunds — automate the boring half?",
    practical: 9, specific: 9, reusable: 8, craft: 9,
  },
  {
    formula: "Noticed [specific detail], [Name] — [one-line fix] for [Company]?",
    example: "Noticed your trial emails stop at day 3, Ben — a day-5 nudge for Funnelly?",
    practical: 9, specific: 9, reusable: 7, craft: 8,
  },
  {
    formula: "[Name], [mutual name] said [pain point] — still true at [Company]?",
    example: "Ruth, David said reporting eats Fridays — still true at Medly?",
    practical: 8, specific: 7, reusable: 7, craft: 8,
  },
  {
    formula: "Idea for [Company]'s [goal], [Name] — [number]-word version inside?",
    example: "Idea for Skylark's activation goal, Noah — 40-word version inside?",
    practical: 7, specific: 6, reusable: 9, craft: 8,
  },
  {
    formula: "[Name], before [deadline/event]: [specific risk] at [Company]?",
    example: "Ivy, before Black Friday: checkout timeouts at Popcart?",
    practical: 8, specific: 8, reusable: 8, craft: 8,
  },
];

function render(c: Candidate): string {
  return `Formula: ${c.formula}\nExample: ${c.example}`;
}

function wordCount(text: string): number {
  return text.trim().split(/\s+/).length;
}

function slotCount(formula: string): number {
  return (formula.match(/\[[^\]]+\]/g) ?? []).length;
}

function score(c: Candidate): number {
  const text = render(c);
  // Hard gates first: under 40 words total, 280-char scorer cap,
  // and a formula must actually have fill-in slots (2-5 to stay reusable).
  const slots = slotCount(c.formula);
  if (wordCount(text) >= 40 || text.length > 280 || slots < 2 || slots > 5) {
    return -1;
  }
  // Weights follow the judge's stated order:
  // practicality > specificity > reusability > craft.
  return (
    c.practical * 40 +
    c.specific * 28 +
    c.reusable * 18 +
    c.craft * 12 -
    Math.max(0, slots - 4) * 3 -
    wordCount(text) * 0.2
  );
}

const ranked = [...candidates].sort((a, b) => score(b) - score(a));
const winner = render(ranked[0]);

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", winner, "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", winner, "utf8");
}
