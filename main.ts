import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

const POEM = [
  "I plugged the cracked phone from the drawer back in",
  "to save the photos.",
  "At two percent the screen woke up",
  "still open to our thread,",
  "",
  "and there inside the draft bar, four years old,",
  "sat what I typed aboard the airport shuttle:",
  "Don't sell the piano. I'm coming back.",
  "",
  "I didn't come back.",
  "You sold the upright to a church in June.",
  "",
  "I tapped Erase All Content,",
  "keyed in the six digits of your birthday",
  "to confirm,",
  "and laid it face-down while the circle spun.",
].join("\n");

if (POEM.trim().length === 0 || POEM.length > 1000) {
  throw new Error(`Poem length ${POEM.length} out of 1..1000 char gate`);
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, POEM, "utf8");
