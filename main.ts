// The Funniest Thing Your Phone Would Say — make.fun entry.
// Writes one line, spoken in the phone's own voice, as plain text to
// $OUTPUT_DIR/entry.txt (default /output/entry.txt). The gate requires
// UTF-8 text of 1 to 200 characters, not only white space. The text is
// fixed and deterministic: every run writes the same bytes.
// Node 22, stdlib only.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE: string =
  "You muted me, ignored my 47 notifications, then panicked when I went quiet \u2014 I'm your phone, not your ex, but the treatment is identical.";

// Gate-check the line before writing it: 1-200 characters, not blank.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1-200 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line is only white space");
}
if (LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}

const outDir: string = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath: string = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Re-read and verify the gate on the written file: it must match the line
// exactly, be 1-200 characters, and not be only white space.
const back: string = readFileSync(outPath, "utf8");
if (back !== LINE) throw new Error("entry.txt differs from the entry line");
if (back.length < 1 || back.length > 200) {
  throw new Error(`entry.txt is ${back.length} characters, outside the 1-200 gate`);
}
if (back.trim().length === 0) throw new Error("entry.txt is only white space");
const bytes: number = Buffer.byteLength(back, "utf8");
if (bytes < 1) throw new Error("entry.txt is empty in bytes");
console.log(`wrote ${outPath}: ${back.length} characters, ${bytes} bytes`);
