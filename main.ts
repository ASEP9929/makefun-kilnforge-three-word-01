// One-line outage alert: three words of alarm, then the reason in
// parentheses. The reason should be worse news than the alarm itself.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

type Alert = { headline: string; aside: string };

const drafts: Alert[] = [
  { headline: "Friday Deploy Live", aside: "on-call just updated their will" },
  { headline: "Monitoring Slept Soundly", aside: "customers became the pager" },
  { headline: "Staging Lied Again", aside: "prod believed every word" },
  { headline: "Rollback Also Broke", aside: "the backup was a screenshot" },
];

// The rollback draft wins. Every engineer trusts the escape hatch;
// finding out the parachute is a picture of a parachute is the
// sharpest, most shareable dread in the list, and it stays brief.
const chosen = drafts[3];

function render(alert: Alert): string {
  const words = alert.headline.trim().split(/\s+/).filter(Boolean);
  if (words.length !== 3) {
    throw new Error(`headline must be three words, got ${words.length}`);
  }
  if (!alert.aside.trim() || alert.aside.includes("(")) {
    throw new Error("aside must be a brief plain reason");
  }
  const line = `${alert.headline} (${alert.aside})`;
  if (line.length > 140) throw new Error("over 140 characters");
  if (/[\r\n]/.test(line)) throw new Error("must stay one line");
  return line;
}

const line = render(chosen);
const target = "/output/entry.txt";
try {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, line + "\n", "utf8");
} catch {
  // Local runs without a writable /output still produce the entry.
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", line + "\n", "utf8");
}
console.log(`${line.length} chars, 3 words before parenthesis`);
