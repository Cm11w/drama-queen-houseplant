import { mkdirSync, writeFileSync } from "node:fs";

const line = "21 mornings unwatered, 21 kettles boiled for coffee beside my pot. I'm not neglected. I'm being taunted to death.";

function assertValidEntry(text: string): void {
  const count = [...text].length;
  if (count < 1 || count > 140) {
    throw new Error(`Entry must be 1-140 characters, got ${count}`);
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not be only whitespace");
  }
  if (text.includes("\r") || text.includes("\n")) {
    throw new Error("Entry must be a single line without CR or LF");
  }
}

assertValidEntry(line);

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", line, "utf8");
}
