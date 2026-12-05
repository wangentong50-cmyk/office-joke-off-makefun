// The One-Sentence Office Joke-Off — make.fun entry.
// The joke turns on the most familiar office absurdity: a meeting
// about too many meetings, followed by a follow-up about that meeting.
// One sentence, setup and punchline in a single breath.
// Revision (review pass): re-checked the 199-char gate locally — 136 chars,
// entry text unchanged.
// Writes one original office joke to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `My manager called a meeting to discuss why we have too many meetings, then booked a follow-up to discuss the meeting about the meetings.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one sentence, UTF-8, inside the competition's 199-char gate.
