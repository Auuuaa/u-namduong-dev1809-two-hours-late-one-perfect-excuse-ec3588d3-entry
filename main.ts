import * as fs from "node:fs";
import * as path from "node:path";

const recipient = "boss";
const hoursLate = 2;

const opening = `Sorry I'm ${hoursLate === 2 ? "two" : hoursLate} hours late.`;
const dreamShift = [
  "Dream-me already clocked in,",
  "finished the report,",
  `and got your "perfect, thanks."`,
].join(" ");
const signOff = "I'm just the sequel.";

const message = [opening, dreamShift, signOff].join(" ");

const words = message.trim().split(/\s+/).filter(Boolean);
if (words.length >= 25) {
  throw new Error(`message must stay under 25 words, got ${words.length}`);
}
if (!recipient) {
  throw new Error("missing recipient");
}

const entryText = message + "\n";

function candidatePaths(): string[] {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  const ordered = [
    fromEnv ? path.join(fromEnv, "entry.txt") : undefined,
    "/output/entry.txt",
    "./entry.txt",
  ];
  return ordered.filter(
    (p): p is string => typeof p === "string" && p.length > 0,
  );
}

function persist(text: string): boolean {
  for (const destination of candidatePaths()) {
    try {
      fs.mkdirSync(path.dirname(destination), { recursive: true });
      fs.writeFileSync(destination, text, "utf8");
      return true;
    } catch {
      continue;
    }
  }
  return false;
}

if (!persist(entryText)) {
  throw new Error("could not write entry.txt");
}

process.stdout.write(entryText);
