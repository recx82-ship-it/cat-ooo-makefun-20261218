// Cat's Out-of-Office — one line (172 chars, gate is 200), in the cat's own voice.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Out of office: my servant is on vacation, so your email has been received, sat on, and will be knocked off the table at 3 a.m. — do not follow up, I won't care then either.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
