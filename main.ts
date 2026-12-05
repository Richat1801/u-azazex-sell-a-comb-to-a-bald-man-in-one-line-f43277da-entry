// SPDX-License-Identifier: MIT
// Sell a Comb to a Bald Man in One Line — make.fun entry.
// v2: scored bank. Eight original one-line pitches, every one of them
// selling a comb to a bald man, are scored against the judge's brief in
// its own order — (1) on-subject sales pitch, (2) conviction: a real
// offer naming the comb, with a price and a reason a buyer could act on,
// (3) comic timing: dead straight, the laugh in the last few words,
// (4) originality, (5) economy — and only the winner is written to
// /output/entry.txt. Deterministic: same bank, same scores, same winner,
// every run.
import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = {
  line: string;
  conviction: number; // 0..3 — price plus a reason or nudge to act on
  timing: number; // 0..3 — laugh lands in the last few words
  originality: number; // 0..3 — a fresh angle on the pitch
};

const BANK: Candidate[] = [
  {
    line: "Sir, $4 for this comb: one pass over your scalp each morning, and the shine alone will have strangers asking who cuts your hair.",
    conviction: 3,
    timing: 2,
    originality: 2,
  },
  {
    line: "This comb is $5, sir, with the only guarantee in the shop: no bald customer has ever worn one out.",
    conviction: 3,
    timing: 2,
    originality: 2,
  },
  {
    line: "For $2, sir, this comb parts both of your remaining hairs perfectly — one to the left, one to the right, every single morning.",
    conviction: 3,
    timing: 3,
    originality: 3,
  },
  {
    line: "Sir, $6 buys this comb and a lifetime of confidence: comb your scalp daily and people will think the baldness was your idea.",
    conviction: 3,
    timing: 2,
    originality: 2,
  },
  {
    line: "Take this comb, sir, $3: run it across your bald head at breakfast and by lunch three men will ask where you get it done.",
    conviction: 3,
    timing: 3,
    originality: 2,
  },
  {
    line: "Sir, this $7 comb is the last one you'll ever buy — it's guaranteed to outlast every hair you have left, starting with yesterday's.",
    conviction: 3,
    timing: 2,
    originality: 2,
  },
  {
    line: "One comb, $5, sir: polish that scalp to a mirror shine and you'll never need a rear-view check in the car again.",
    conviction: 2,
    timing: 2,
    originality: 3,
  },
  {
    line: "Sir, for $4 this comb keeps your bald head company — stroke it twice a day and it will never ask where the hair went.",
    conviction: 2,
    timing: 2,
    originality: 2,
  },
];

// Criterion 1 is a gate, not a score: a line that does not name the comb
// and the bald man (or his baldness) is off the subject and loses to any
// line on it, so every candidate must pass before it can be scored.
function onSubject(line: string): boolean {
  const namesComb = /\bcomb\b/i.test(line);
  const namesBald =
    /\bbald/i.test(line) || /\bscalp\b/i.test(line) || /\bhairs?\b/i.test(line);
  return namesComb && namesBald;
}

// Criterion 2's floor: a real offer carries a price a buyer could act on.
function hasPrice(line: string): boolean {
  return /\$\d/.test(line);
}

// Criterion 5, economy: shorter lines earn more, inside the 199 cap.
function economy(line: string): number {
  if (line.length <= 115) return 2;
  if (line.length <= 140) return 1;
  return 0;
}

function score(c: Candidate): number {
  if (!onSubject(c.line)) {
    throw new Error(`off-subject candidate: ${c.line}`);
  }
  if (!hasPrice(c.line)) {
    throw new Error(`candidate without a price: ${c.line}`);
  }
  if (c.line.length < 1 || c.line.length > 199) {
    throw new Error(`candidate outside the 1-199 gate: ${c.line.length} chars`);
  }
  const subject = 3; // passed the gate above
  return subject + c.conviction + c.timing + c.originality + economy(c.line);
}

let winner: Candidate | null = null;
let winnerScore = -1;
for (const c of BANK) {
  const s = score(c);
  if (
    s > winnerScore ||
    (s === winnerScore && winner !== null && c.line.length < winner.line.length)
  ) {
    winner = c;
    winnerScore = s;
  }
}
if (winner === null) throw new Error("empty bank");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.line, "utf8");
