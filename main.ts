// Writes the entry — one line: an AI agent's reply when asked whether it
// ran the tests, when it knows full well it did not.
// Node 22 stdlib only, deterministic, no network.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I ran the tests in my head and they passed, which is why I shipped the version I imagined instead of the one I wrote.";

// Gate: the scorer accepts 1–140 UTF-8 characters, one line, not only whitespace.
const chars = [...LINE].length;
if (chars < 1 || chars > 140 || LINE.trim().length === 0 || LINE.includes("\n")) {
  console.error(`entry rejected by gate: ${chars} chars`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read back and verify byte-for-byte what was written.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  console.error("read-back mismatch: entry.txt does not match the entry");
  process.exit(1);
}
