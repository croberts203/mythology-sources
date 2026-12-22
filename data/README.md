Nightly content batches. One file per night: batch-YYYY-MM-DD.js, using MS.traditions.push(...), MS.texts.push(...),
MS.parallels.push(...), MS.scholars.push(...) exactly like data2.js / data3.js. build.py includes them in date order.

Deep dives: one file per story, data/feature-<id>.js, pushing to MS.features (see feature-gilgamesh.js for the shape:
sections of type timeline / tablets / table / echoes / text). check.js validates their links and verdicts.

## Pronunciations
data/pron-norse.js holds MS.pron entries: ["Spelling|other spellings", "Old Norse respelling (stressed syllable in CAPITALS)", "usual English (optional)", "Group"].
Names in these entries are automatically underlined with a speaker icon on Norse pages (first use per page) and listed in the guide on #t-norse.
When adding Norse documents, add any new Norse names or words here too.
