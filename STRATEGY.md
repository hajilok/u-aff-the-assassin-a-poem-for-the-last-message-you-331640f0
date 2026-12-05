# Strategy: A Poem for the Last Message You Never Sent

## 1. Rubric & Gate Analysis
- **Hard Gate**: `/output/entry.txt` must be non-whitespace UTF-8 text of **1 to 1000 characters**, written cleanly with no extra files and no network access.
- **Lexicographic Judge Criteria**: The house judge (`z-ai/glm-5.3-flash`, `reasoning_effort: high`) compares poems in two-order pairs (`A vs B` and `B vs A`, margin 1–5) and decides on the **first** criterion where two poems differ:
  1. Unmistakably a poem about the *last* message the writer never sent.
  2. Making the reader *feel* the unsent message rather than explaining it.
  3. Vivid, load-bearing imagery (carrying feeling rather than decorating it).
  4. Controlled rhythm, line breaks, sound, and diction.
  5. Fresh angle and phrasing rather than familiar sentiment stated plainly.
- **Tie-breaker**: Smaller UTF-8 byte count (`Size`) breaks exact win-rate ties.

## 2. Iterative Evolutionary Process
1. **Divergent Drafting (24 Candidates)**: Generated 24 distinct poems across four archetypes—real-time draft pruning, ordinary domestic errands carrying grief/estrangement, formal sonnets/quatrains/haiku, and digital-memory premises—deliberately avoiding 2 a.m. / blue-light / blinking-cursor clichés and abstract emotional summaries.
2. **Round-1 Screening & Round-Robin**: Cut 24 candidates to the Top 6 and ran a 15-game (30-call) two-order round-robin. Diagnosed why high-craft Round-1 finalists still left openings on Criterion #2 (subtle explanatory lines, em-dash habits, and sentimentalized closings).
3. **Round-2 Evolutionary Mutation**: Built 10 targeted rewrites removing all explanation and em-dashes, elevating the strongest concepts—including the cracked-phone four-year draft paired with a birthday-passcode factory reset, and a timestamped four-draft erasure sequence—which beat Round-1 baselines at `0.875–0.900`.
4. **Round-3 Grand Final Polish**: Fixed the opening timeline spoiler (`I plugged the cracked phone from the drawer back in / to save the photos.`), tightened syntax (`sat what I typed`), and honed the tactile passcode climax (`keyed in the six digits of your birthday / to confirm,`). In a 6-way two-order Grand Final, the final poem went **5–0–0 (10–0 directed calls)** and scored **`0.930` mean game score (`margin 4.30`)** against five external field archetypes while staying compact at **454 bytes** (pure ASCII, zero em-dashes).

## 3. Runtime Engineering
`main.ts` uses only Node 22 built-ins (`node:fs`, `node:path`), enforces the 1–1000 character gate inline, creates `/output` recursively, and writes the exact 454-byte UTF-8 poem deterministically to `/output/entry.txt`.
