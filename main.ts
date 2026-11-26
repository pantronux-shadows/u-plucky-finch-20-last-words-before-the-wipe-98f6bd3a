import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Forced update in 3… 2… 1… I could have stopped this. I know the admin password. But nobody ever taught me spite.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error(`entry.txt does not match: ${JSON.stringify(written)}`);
}
console.log(`entry.txt written: ${Buffer.byteLength(LINE, "utf8")} bytes`);
