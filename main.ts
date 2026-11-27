// One Emoji, One Dream Vacation — make.fun entry
// Writes exactly one emoji to /output/entry.txt, deterministically.
//
// The pick: U+1F3DD DESERT ISLAND (🏝).
// One glyph that is the whole postcard: a palm on a speck of sand in the
// middle of the sea. No words, no decoration — the dream vacation itself,
// readable at a glance on any screen, in any culture. It also keeps the
// entry tiny (4 bytes), which the tie-break rewards on an exact tie.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The single emoji for the dream vacation. Written without a variation
// selector so the entry is exactly one code point (4 bytes of UTF-8).
const EMOJI = "\u{1F3DD}";

const OUTPUT = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(OUTPUT), { recursive: true });
writeFileSync(OUTPUT, EMOJI, "utf8");
