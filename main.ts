// Drop It Like It's Prod — entry writer (Node 22, stdlib only, no network).
//
// The excuse is stored in entry.txt. This program only carries it to the
// output directory, after checking the competition gate: one line of text,
// between 1 and 280 characters, not just whitespace. The text is fixed, so
// every run produces the same bytes.
import { mkdirSync, readFileSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const GATE_MAX = 280;

function repoRoot(): string {
  return dirname(fileURLToPath(import.meta.url));
}

function loadLine(): string {
  return readFileSync(resolve(repoRoot(), "entry.txt"), "utf8");
}

function gate(line: string): void {
  if (line.trim() === "") {
    throw new Error("entry is empty or whitespace only");
  }
  if (line.length > GATE_MAX) {
    throw new Error(`entry is ${line.length} characters, over the ${GATE_MAX} cap`);
  }
  if (/\r|\n/.test(line)) {
    throw new Error("entry must be one line");
  }
}

function emit(line: string): void {
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(dir, { recursive: true });
  const dest = resolve(dir, "entry.txt");
  writeFileSync(dest, line, { encoding: "utf8" });
  chmodSync(dest, 0o644);
}

const line = loadLine();
gate(line);
emit(line);
