import { writeFileSync, chmodSync } from "node:fs";

const line =
  "I told my mom crypto was my retirement plan. She checked my balance: $37.42. She said, 'Retire from what, exactly?'";

// Gate: the competition caps the joke at 200 characters.
if (line.length === 0 || line.length > 200) {
  throw new Error(`joke must be 1-200 chars, got ${line.length}`);
}

const out = "/output/entry.txt";
writeFileSync(out, line + "\n", "utf8");
chmodSync(out, 0o644);
