import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { sentence } from "./sentence.ts";

const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

function main(): void {
  if (sentence.length < 1 || sentence.length > 199) {
    throw new Error(`Entry length ${sentence.length} is outside 1-199`);
  }

  if (sentence !== sentence.trimEnd()) {
    throw new Error("Entry has trailing whitespace");
  }

  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, sentence, "utf8");

  console.log(sentence.length);
}

main();
