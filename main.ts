import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-star review of Earth from a disappointed alien tourist.
// Two sentences, deadpan, one specific traveller grievance (room service).
const ENTRY =
  "Room service listed seventeen kinds of potato and nothing my species can digest; the waiter suggested I 'just try the chips'. One star; the chips were the best part.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
