// Late, but with paperwork: the alarm lost the argument by going quiet,
// and the snooze button put in for overtime it fully intended to take.
// Gate: one line, at most 160 characters (sealed gate allows 1..500).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 160;

// Two workplace metaphors carry it: a disagreement settled by silence, and
// a snooze button treated like an employee filing for overtime. The excuse
// sounds sheepish rather than smug, which is how late people actually talk.
const EXCUSE =
  "Sorry I'm late — my alarm and I had a disagreement, it won by going " +
  "silent, and my snooze button filed for overtime.";

function checkExcuse(text: string): string {
  if (text.trim() !== text) throw new Error("excuse must not carry padding");
  if (/[\r\n]/.test(text)) throw new Error("excuse must stay on one line");
  if (/https?:\/\//i.test(text)) throw new Error("excuse must not contain a link");
  if (!/^Sorry I'm late/.test(text)) throw new Error("excuse must own the lateness");
  const count = Array.from(text).length;
  if (count === 0 || count > LIMIT) {
    throw new Error(`excuse is ${count} characters, gate allows 1..${LIMIT}`);
  }
  return text;
}

function main(): void {
  const line = checkExcuse(EXCUSE);
  const dir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), `${line}\n`, { encoding: "utf8" });
  console.log(`late-to-work excuse written (${Array.from(line).length} chars)`);
}

main();
