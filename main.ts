import { mkdirSync, writeFileSync } from "node:fs";

const PICKUP =
  "Are you a CAPTCHA? Because I had to prove I was human three times before you would even look at me.";

const len = PICKUP.length;
if (len === 0 || len > 200) throw new Error(`pickup line is ${len} chars, must be 1..200`);
if (/\n/.test(PICKUP)) throw new Error("pickup line must be a single line");
if (!PICKUP.startsWith("Are you")) throw new Error("pickup line must open as a question");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PICKUP, "utf8");
