import { mkdirSync, writeFileSync } from "node:fs";

// Mechanism: escalation — a domestic catastrophe. Toast burns, the smoke
// alarm summons the fire department, and the punchline is having to explain
// breakfast to two firefighters. Concrete, vivid, quotable; no traffic /
// alarm-didn't-go-off / overslept cliché, no cat, no meta-AI joke. The
// implausibility is deadpan, same pattern as the towed-car line.
const line =
  "My toast caught fire, the smoke alarm called the fire department, and I had to explain breakfast to two firefighters.";

// Guard: the gate refuses anything over 200 characters, so fail loudly here
// instead of shipping an entry the judge never sees.
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry is ${line.length} chars, gate needs 1-200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
