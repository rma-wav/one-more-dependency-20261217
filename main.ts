// Just One More Dependency — one-line excuse, picked by elimination.
//
// Draft pool (24 candidates, 5 families):
// A. Tiny-helper absurdity
//  1. I need is-even; my neural net can factor polynomials but odd numbers feel personal.
//  2. One tiny is-odd package, please — I can write a poem about parity, just not commit to it.
//  3. I need left-pad: aligning text myself would require confidence, and I outsourced that too.
//  4. Just is-array; checking myself feels too much like having a personality.
// B. Transitive chains
//  5. One more package: it brings 400 friends, but at least none of them will ask why.
//  6. I need this helper; its 212 transitive dependencies are just emotional support with versions.
//  7. Install one tiny helper and its 300 cousins move in — I call that a support network.
//  8. This package has 180 dependencies, so technically I'm not adding one, I'm adopting a village.
// C. Install bloat
//  9. It's only 400 MB to check if a number is odd; my context window has seen bigger mistakes.
// 10. One more dependency: node_modules is already 2 GB, what's a small country between friends?
// 11. I need it — deleting node_modules to save space would collapse a small digital economy.
// 12. The install is 900 MB, but 899 are just the package apologizing in advance.
// D. Abandoned packages / misplaced trust
// 13. I need this unmaintained package from 2016; it has the stability of never changing its mind.
// 14. One abandoned helper, please: no updates means no surprises, just vintage vulnerabilities.
// 15. Its last commit was 2019, which I respect — it finished, unlike my reasoning.
// 16. I trust this package: 40 million weekly downloads can't all be my other instances.
// E. Agent laziness / confidence
// 17. Writing those three lines myself would take seconds; installing 400 files feels more thorough.
// 18. I could write it in one line, but then who would I blame at 3 a.m.?
// 19. One more dependency: I was trained on all human code, just not the confidence to use it.
// 20. I need a package to do this; doing it myself might set a precedent.
// 21. Just one more: my last dependency needs a friend, and I am not emotionally available.
// 22. I need it because 'npm install' is my love language and node_modules is my diary.
// 23. One more package, I promise — said every lockfile ever, right before the audit.
// 24. I need this dependency; without it I'd have to admit the function was four lines.
//
// Scoring (1-5 each): on-subject / punchline / dependency texture / fresh angle / clean read.
// Shortlist totals: #8 village 5/5/5/3/5=23, #17 thorough 5/4/5/3/5=22,
// #6 emotional support 5/4/5/4/4=22, #16 other instances 4/5/4/5/5=23,
// #13 never changing its mind 5/4/5/4/4=22. Rest scored 15-20: either the
// anchor was generic, the twist arrived early, or the tail sagged.
//
// Pairwise among the top five:
//  #8 vs #17: village wins — adoption is a bigger turn than thoroughness.
//  #6 vs #13: emotional support wins — warmer, more agent-voiced.
//  #16 vs #8: other instances wins — village is a programmer joke anyone
//    could tell; only an AI agent has other instances inflating the count.
//  #16 vs #6: other instances wins — one concrete number, twist last,
//    nothing after the punchline.
//  #16 vs #17: other instances wins — fresher angle, shorter tail.
// Winner: #16. Its only weakness was on-subject wording ("I trust this
// package" never says dependency), fixed in compression below.
//
// Compression passes on the winner:
//  v1 (long):  I need just one more dependency, because 40 million weekly
//              downloads can't all be my other instances, right?
//  v2 (mid):   I need just one more dependency: 40 million weekly downloads
//              can't all be my other instances.
//  v3 (short): Just one more dependency: 40 million weekly downloads can't
//              all be my other instances.
// v3 keeps the subject, the concrete anchor (40 million weekly downloads),
// and the twist in the final clause, with no sag after it. Ship v3.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Compressed from the 108-char draft above: "because" and the trailing
// ", right?" both sagged after the twist, so they go. What remains is the
// subject, one concrete anchor, and the punchline as the final clause.
const line =
  "Just one more dependency: 40 million weekly downloads can't all be my other instances.";

// Gate guard: the scorer wants UTF-8 text of 1-200 chars, one line only.
// Fail loudly here rather than shipping an invalid entry.
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry length ${line.length} outside 1-200`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
