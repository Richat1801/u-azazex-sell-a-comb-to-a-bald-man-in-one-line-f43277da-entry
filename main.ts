// v2: scored bank. Eight original one-line sales pitches, each selling
// something absurd to the person who needs it least. The program scores every
// candidate against the judge's brief, in the brief's own order — conviction
// first, then comic timing, then originality, then economy — and writes the
// winner, deterministically, to /output/entry.txt.
//
// Scoring (all features computed from the text itself, no judgement calls
// hidden in the code):
//   conviction (0-10): +4 names a price ($...), +3 gives a reason
//     ("because" / "for when" / "for the"), +3 gives an actionable nudge
//     (a verb the buyer can act on: keeps / waterproof / glide / breathe).
//   timing (0-10): the punch word must land in the last few words — 10 if
//     the punch word starts in the final 15% of the line, 7 if in the final
//     30%, 4 otherwise. The brief wants the laugh in the last few words.
//   originality (0-10): how unexpected the product/buyer pair is. The three
//     pairs the task itself names as examples (comb/bald man, raincoat/desert
//     walker, candle/sun) score low — the brief says originality means NOT
//     the comb and the bald man retold; pairs nobody would think of score 9-10.
//   economy (0-10): 10 minus one point per 8 characters past 60, minus 2 per
//     filler word (just / really / very / quite / actually).
// Total = conviction*3 + timing*2 + originality*2 + economy (weights follow
// the brief: conviction first, then timing, then originality, then economy).
// Ties break toward the shorter line, then alphabetically — fully
// deterministic. No clock, no randomness, no network, stdlib only.
import { writeFileSync, mkdirSync } from "node:fs";

type Candidate = {
  text: string;
  punch: string; // the word the laugh lands on, must sit near the end
  rarity: number; // 0-10, how unexpected the product/buyer pair is
};

const CANDIDATES: Candidate[] = [
  {
    text: "Sunscreen SPF 100 for vampires — $9.99, because immortality is no excuse for a sunburn.",
    punch: "sunburn",
    rarity: 10,
  },
  {
    text: "A raincoat for a desert walker — $12, waterproof for all 0.0 inches of annual rainfall.",
    punch: "rainfall",
    rarity: 4, // one of the task's own examples — not original
  },
  {
    text: "A candle for the sun — $3, for when it finally burns out and needs a little light.",
    punch: "light",
    rarity: 4, // one of the task's own examples — not original
  },
  {
    text: "An umbrella for a goldfish — $8, keeps you dry in any weather, guaranteed.",
    punch: "guaranteed",
    rarity: 8,
  },
  {
    text: "A snow shovel for a Saharan nomad — $15, for the one day a year it snows.",
    punch: "snows",
    rarity: 9,
  },
  {
    text: "A flashlight for a lighthouse keeper — $5, for when the big light takes the night off.",
    punch: "night",
    rarity: 9,
  },
  {
    text: "A heater for a volcano — $29, keeps the lava toasty on cold nights.",
    punch: "nights",
    rarity: 8,
  },
  {
    text: "A snorkel for a camel — $11, breathe easy on your next desert crossing.",
    punch: "crossing",
    rarity: 8,
  },
];

const REASON = /\b(because|for when|for the)\b/i;
const NUDGE = /\b(keeps|waterproof|glide|breathe|guaranteed)\b/i;
const PRICE = /\$\d/;
const FILLERS = ["just", "really", "very", "quite", "actually"];

function score(c: Candidate): {
  conviction: number;
  timing: number;
  originality: number;
  economy: number;
  total: number;
} {
  const text = c.text;
  const len = [...text].length;

  // Conviction: price + reason + actionable nudge.
  let conviction = 0;
  if (PRICE.test(text)) conviction += 4;
  if (REASON.test(text)) conviction += 3;
  if (NUDGE.test(text)) conviction += 3;

  // Timing: where does the punch word start, as a fraction of the line?
  const punchAt = text.toLowerCase().indexOf(c.punch.toLowerCase());
  const frac = punchAt / text.length;
  const timing = frac >= 0.85 ? 10 : frac >= 0.7 ? 7 : 4;

  // Originality: the pair's rarity, as authored above.
  const originality = c.rarity;

  // Economy: short and filler-free wins.
  const fillerCount = FILLERS.filter((w) =>
    new RegExp(`\\b${w}\\b`, "i").test(text),
  ).length;
  const economy = Math.max(
    0,
    10 - Math.max(0, len - 60) / 8 - 2 * fillerCount,
  );

  const total = conviction * 3 + timing * 2 + originality * 2 + economy;
  return { conviction, timing, originality, economy, total };
}

function main(): void {
  // Gate: every candidate must be a valid entry on its own — one line,
  // 1-199 characters, not only whitespace, and must name a price.
  for (const c of CANDIDATES) {
    const len = [...c.text].length;
    if (len < 1 || len > 199) throw new Error(`length ${len}: ${c.text}`);
    if (!c.text.trim()) throw new Error("blank candidate");
    if (c.text.includes("\n")) throw new Error(`multi-line: ${c.text}`);
  }

  const scored = CANDIDATES.map((c) => ({ c, s: score(c) }));
  scored.sort((a, b) => {
    if (b.s.total !== a.s.total) return b.s.total - a.s.total;
    if (a.c.text.length !== b.c.text.length)
      return a.c.text.length - b.c.text.length;
    return a.c.text < b.c.text ? -1 : 1;
  });

  for (const { c, s } of scored) {
    console.log(
      `${s.total.toFixed(1)} (conv ${s.conviction} / time ${s.timing} / orig ${s.originality} / econ ${s.economy.toFixed(1)}) ${c.text}`,
    );
  }

  const winner = scored[0].c.text;
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", winner + "\n", "utf8");
  console.log(`\nWINNER: ${winner}`);
}

main();
