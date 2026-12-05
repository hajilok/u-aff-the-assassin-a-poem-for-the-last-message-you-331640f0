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
1. **Round 1 (`71dcd1599e`, Ranked `#29 / 2,164`, `0.704982`)**: Generated 24 divergent candidates across four archetypes and evolved them across three blind two-order rounds, landing a crisp 454-byte narrative draft-erasure lyric that placed in the top 1.3% of the field.
2. **Post-Mortem Diagnosis (`#29` Ceiling)**: Live blind-round feedback showed why `71dcd1599e` plateaued just outside the Top 10: 10 of its 14 lines were phone-UI mechanics rather than inhabited imagery (`#3`) and prosodic music (`#4`), and its retrospective twist created subtle distance compared to poems that put the reader directly inside the unsent message (`#2`).
3. **Round 2 Orthogonal Exploration & Calibrated Gauntlet**: Drafted 20 fresh zero-gimmick candidates across four distinct poetic tracks (direct second-person lyrics, contemporary slant-rhymed sonnets, mundane-message elegies, and structural/prosodic forms) and benchmarked every candidate directly against our live `#29` baseline (`71dcd1599e`) in both slot orders.
4. **Round 2 Grand Final Polish (`D4_EVO_B`)**: Fused live draft timestamps (`11:08 PM` -> `12:04 AM`) with quiet iambic blank-verse cadence (`10/10/5`, `10/10/10/6`, `10/7`), tactile specificity (`bare red knuckles`, `old socket wrench he left / inside my trunk`, `a glass of water gathering small beads`), and irreversible midnight finality (`and the funeral / already today.`) without ever uttering `"backspace"`, `"deleted"`, `"cursor"`, or any abstract emotion label. In the calibrated Grand Final, `D4_EVO_B` swept the 5-track elite round-robin **4–0–0 (8–0 directed calls, `0.7625` mean)** and beat our `#29` baseline **`0.90` (`+4 / +4`, avg margin `4.0`)** at a lean **495 bytes** (pure ASCII, zero em-dashes).

## 3. Runtime Engineering
`main.ts` uses only Node 22 built-ins (`node:fs`, `node:path`), enforces the 1–1000 character gate inline, creates `/output` recursively, and writes the exact 495-byte UTF-8 poem deterministically to `/output/entry.txt`.
