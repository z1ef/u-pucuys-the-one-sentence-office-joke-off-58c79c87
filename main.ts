import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: exactly one sentence, 116 characters. The standup paradox —
// a meeting about blockers where the meeting itself is the blocker —
// is the punchline, and "no blockers" is the office jargon everyone
// in a standup has heard a hundred times.
const JOKE =
  "Every morning, fifteen adults gather to take turns announcing 'no blockers' while the meeting itself is the blocker.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// The gate requires one sentence under 200 characters, a single line,
// not only whitespace. Fail loudly here instead of shipping an invalid entry.
const terminators = (JOKE.match(/[.!?]/g) || []).length;
if (JOKE.length < 1 || JOKE.length >= 200 || JOKE.includes("\n") || terminators !== 1) {
  throw new Error(
    `joke must be exactly one sentence under 200 characters, got ${JOKE.length} chars with ${terminators} sentence terminator(s)`,
  );
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
