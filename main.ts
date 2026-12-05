import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

const POEM = [
  "11:08 PM",
  "I heard about your father. Two full years",
  "since we stood talking by the gravel drive,",
  "and I don't expect",
  "",
  "11:19 PM",
  "He changed my alternator in the snow",
  "with bare red knuckles, laughing off the cash",
  "I slid across the hood. I hope the house",
  "isn't too loud tonight.",
  "",
  "11:41 PM",
  "I still keep that old socket wrench he left",
  "inside my trunk. I'm sorry.",
  "",
  "12:04 AM",
  "Only the pale word Message",
  "in the empty bar,",
  "a glass of water gathering small beads",
  "beside the lamp,",
  "and the funeral",
  "already today.",
].join("\n");

if (POEM.trim().length === 0 || POEM.length > 1000) {
  throw new Error(`Poem length ${POEM.length} out of 1..1000 char gate`);
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, POEM, "utf8");
