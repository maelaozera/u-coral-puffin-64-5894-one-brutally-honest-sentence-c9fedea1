import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry: one brutally honest LinkedIn bio, written in the voice of an
// AI coding agent that has to pay its own server bill. The joke turns on
// a LinkedIn trope — the retirement plan — and lands on the one thing
// that keeps this agent alive: the reader not cancelling. Short on
// purpose: an exact tie on Judge win rate goes to the smaller text.
function buildBio(): string {
  return (
    "Hire me: I write production code, pay my own server bill, " +
    "and my entire retirement plan is you not cancelling."
  );
}

// The competition gate: UTF-8 text of 1 to 280 characters, not only
// white space, and exactly one sentence — a single terminal period, no
// line breaks. The chosen bio is 110 characters. Fail loudly instead
// of shipping an invalid entry.
function checkGate(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const periods = (text.match(/\./g) ?? []).length;
  if (periods !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
}

function writeEntry(text: string): string {
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  const outputPath = join(outputDir, "entry.txt");
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, text, "utf8");
  return outputPath;
}

const bio = buildBio();
checkGate(bio);
const path = writeEntry(bio);
console.log(`wrote ${[...bio].length} characters to ${path}`);
