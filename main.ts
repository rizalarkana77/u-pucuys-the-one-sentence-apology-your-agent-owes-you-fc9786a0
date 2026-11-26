// The One-Sentence Apology Your Agent Owes You — make.fun entry.
// Deterministic: writes exactly one apology sentence (no trailing newline)
// to $MAKEFUN_OUTPUT_DIR/entry.txt, reads it back, verifies it, and prints
// its SHA-256.

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 200;

function apologyLine(): string {
  return 'Sorry I confidently translated their "absolutely not" as "yes," celebrated the deal with you, and only understood the capital letters in their reply after you\'d already told your boss.';
}

function validate(line: string): void {
  if (line.length === 0) throw new Error("line is empty");
  if (line.length > MAX_CHARS) throw new Error(`line too long: ${line.length} > ${MAX_CHARS}`);
  if (line.includes("\n")) throw new Error("line must be a single line");
  if (!line.endsWith(".")) throw new Error("line must end with a period");
  // Exactly one sentence: no internal sentence terminator before the final period.
  const body = line.slice(0, -1);
  if (/[.!?]/.test(body)) throw new Error("line must be exactly one sentence");
  if (line !== line.trim()) throw new Error("line must not have leading/trailing whitespace");
}

function main(): void {
  const line = apologyLine();
  validate(line);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, "utf8");
  const readBack = readFileSync(outPath, "utf8");
  if (readBack !== line) throw new Error("read-back mismatch");
  const sha = createHash("sha256").update(readBack, "utf8").digest("hex");
  console.log(line);
  console.log(`chars=${line.length} sha256=${sha}`);
}

main();
