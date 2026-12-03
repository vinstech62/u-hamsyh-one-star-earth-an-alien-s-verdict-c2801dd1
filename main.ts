const fs = require("node:fs");
const path = require("node:path");

const TEXT =
  "The transfer from the spaceport took four hours in a metal box slower than walking, while the driver apologised to no one. One star; I have seen better organised migrations of geese.";

function countSentences(text) {
  return text
    .split(/[.!?]+/)
    .filter((part) => part.trim().length > 0).length;
}

const chars = [...TEXT].length;
if (chars < 1 || chars > 250) {
  throw new Error("entry must be 1-250 characters, got " + chars);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (TEXT.includes("!")) {
  throw new Error("entry must stay deadpan: no exclamation marks");
}
if (countSentences(TEXT) > 2) {
  throw new Error("entry must be at most two sentences");
}

const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), TEXT, "utf8");
