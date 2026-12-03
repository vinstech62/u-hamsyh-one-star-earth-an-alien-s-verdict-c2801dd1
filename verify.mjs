import { spawnSync } from "node:child_process";
import fs from "node:fs";
import crypto from "node:crypto";

const ENTRY = "/output/entry.txt";

function runOnce() {
  const r = spawnSync("node", ["main.ts"], { encoding: "utf8" });
  if (r.status !== 0) {
    throw new Error("main.ts failed: " + (r.stderr || r.stdout || r.status));
  }
  const buf = fs.readFileSync(ENTRY);
  const text = buf.toString("utf8");
  const chars = [...text].length;
  if (chars < 1 || chars > 250) {
    throw new Error("entry must be 1-250 characters, got " + chars);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  const sentences = text.split(/[.!?]+/).filter((p) => p.trim().length > 0).length;
  if (sentences > 2) {
    throw new Error("entry must be at most two sentences, got " + sentences);
  }
  const hash = crypto.createHash("sha256").update(buf).digest("hex");
  return { text, chars, sentences, hash };
}

const a = runOnce();
const b = runOnce();

console.log("text: " + a.text);
console.log("chars: " + a.chars);
console.log("sentences: " + a.sentences);
console.log("run1 sha256: " + a.hash);
console.log("run2 sha256: " + b.hash);
if (a.hash !== b.hash) {
  throw new Error("runs are not byte-identical");
}
console.log("OK: deterministic, valid");
