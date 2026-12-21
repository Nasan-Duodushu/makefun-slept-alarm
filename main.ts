const fs = await import("node:fs");
const path = await import("node:path");

const parts = [
  "I heard it.",
  "I just assumed it was applauding how well I was sleeping",
  "and took an encore.",
];
const entry = parts.join(" ");
if ([...entry].length > 140) throw new Error("excuse over the 140-character gate");

fs.mkdirSync(path.dirname("/output/entry.txt"), { recursive: true });
fs.writeFileSync("/output/entry.txt", entry + "\n", { encoding: "utf8" });
