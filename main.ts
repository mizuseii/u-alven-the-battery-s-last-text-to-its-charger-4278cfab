// The Battery's Last Text to Its Charger: 4% at the airport.
// Idea: left at 4% in the airport, the battery still holds on through
// boarding, takeoff, and the ex's 47 unread messages, then asks the
// charger to tell the power bank it did its best. Loyal to the end,
// and the loyalty is the joke.
// Fresh vs the field (50 titles sampled): saturated clusters avoided —
// 1% left, charging the AirPods first, junk drawer with the dead AAs,
// left at 2% since breakfast; no airport + ex's unread messages angle
// in the field. Specific number, named place, one sentence.
// Verified 2026-11-26: entry is exactly 150 characters, one sentence,
// one trailing period, no trailing newline. Gate guard below enforces
// the 1–200 char, single-sentence rule at runtime so a bad edit can
// never ship an invalid entry: it throws unless the line is one
// sentence of 1–200 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You left me at 4% in the airport, and I still held on through boarding, takeoff, and your ex's 47 unread messages — tell the power bank I did my best.";

if (line.length < 1 || line.length > 200) throw new Error("entry must be 1-200 chars");
if (line !== line.trim()) throw new Error("entry must not have leading/trailing whitespace");
if (line.trim().split(/[.!?]+/).filter(Boolean).length !== 1) throw new Error("entry must be one sentence");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote ${line.length} characters to /output/entry.txt`);
