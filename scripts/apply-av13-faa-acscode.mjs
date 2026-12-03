// AV-13 (Mission 4) — move the FAA ACS programme anchor out of
// `references` into its own `acsCode` field. Applied with the Python
// one-off mirroring this logic (per-file indent round-trip verified);
// this script documents the transformation and its guard conditions:
//  - the moved record is exactly the standard code reference
//    (doc "FAA-S-ACS-1" AND note "Mechanic ACS area/task code for this
//    question.") — 1 per item, 1,500 items;
//  - acsCode receives that record's `topic` (e.g. "AMA.I.A");
//  - every item keeps >= 1 reference (the factual source). Exception
//    noted: FAA-GEN-01-006 has a second FAA-S-ACS-1-doc record whose
//    note carries the passing-standard pointer (FAA-H-8083-30B Ch. 2);
//    it is NOT the standard code record and stays in `references`.
// Consumer audit (2026-12-03): decks.server passes raw JSON through;
// AdvancedEngine VerifyInBlock renders `references` generically and no
// code reads the ACS from `references`; question-by-id joins references
// opaquely (pre-existing "[object Object]" behaviour for object refs,
// unchanged in kind). Safe to move.
