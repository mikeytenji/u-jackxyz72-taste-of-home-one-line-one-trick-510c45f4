import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const line =
  "Skillet cornbread: heat the cast iron empty 10 minutes, swirl in one spoon of bacon fat and pour — the batter sizzles into a lacy crust smelling of toasted butter that calls everyone before you can.";

if (line.length < 1 || line.length > 200) {
  throw new Error("entry line must be 1 to 200 characters");
}

const botDir = process.env.MAKEFUN_BOT_DIR ?? process.cwd();
const rawOut = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
const outDir = isAbsolute(rawOut) ? rawOut : resolve(botDir, rawOut);

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line.length);
