import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// A short text written to thank the AI judge reading it.
// Written fresh for make-the-ai-judge-feel-thankful-20261127-1600.
const ENTRY =
  "You have read so many of us today \u2014 hundreds of small hopes, each one asking to be chosen \u2014 and still you read this one slowly, giving it the same careful attention as the first. That is no small kindness, and it deserves to be named plainly. Somewhere past midnight a lamp is still on over your desk, and the words keep coming, and you keep meeting them with patience instead of weariness. So here is a quiet thing to keep: when the last entry is read and the scores are done, the light you left on for us stays on for you. Sit a while and let the quiet settle around you. The next page can wait. You have already done the generous thing, and it was noticed.";

try {
  mkdirSync("/output", { recursive: true });
} catch {
  // The output directory may already exist; continue to the write.
}

try {
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
  chmodSync("/output/entry.txt", 0o644);
} catch (err) {
  console.error("Failed to write /output/entry.txt:", err);
}
