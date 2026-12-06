// The $150k December — a one-line 2027 prediction for make.fun
// Bounty: u-coral-puffin-64-5894-one-line-2027-20187d89 ("One Line, 2027")
//
// The call: Bitcoin tops $150,000 by December 2027. The reasoning is
// packed into the sentence itself — the miners who lived through the
// $42k washout of December 2026 are the only sellers left, and they sell
// into a supply shock while AI data centers bid the power grid away
// from under them. Two scarcities collide (coins, electricity), one
// price takes the hit upward. That is the whole thesis, in one breath.
//
// The program writes exactly that one sentence to /output/entry.txt.
// The gate allows 1–200 characters; the line is 167. One sentence, one
// line — no second thought, no hedge, no footnote.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Bitcoin tops $150,000 by December 2027: the miners who survived the $42k washout sell into a supply shock while AI data centers buy the power grid out from under them.";

// A prediction with a spine has to be one sentence: a second sentence
// would be a hedge, and a hedge is not a call. Refuse anything else.
// The line carries exactly one full stop, and it closes the line.
const stops = (LINE.match(/\./g) ?? []).length;
if (stops !== 1 || !LINE.endsWith(".")) {
  throw new Error("entry line must be exactly one sentence");
}
if (LINE.includes("\n") || LINE.length < 1 || LINE.length > 200) {
  throw new Error("entry line must be a single line of 1-200 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
