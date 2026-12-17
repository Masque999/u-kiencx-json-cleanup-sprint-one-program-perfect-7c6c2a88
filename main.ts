// JSON Cleanup Sprint
//
// Reads a JSON array of objects from stdin, removes later duplicates by
// `id` (keeping the first occurrence and all of its fields), sorts the
// survivors by numeric `id` ascending, and writes a JSON array to stdout.
//
// Input is guaranteed valid and every `id` is a safe integer, so no
// validation layer is needed; empty input is treated as an empty array.
// Complexity: O(n) deduplication via Set + O(n log n) sort, O(n) memory.

import * as fs from "node:fs";

type Row = { id: number; [key: string]: unknown };

function writeEntry(json: string): void {
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(dir + "/entry.txt", json);
}

async function main(): Promise<void> {
  // Collect stdin in chunks so large inputs split across reads are handled.
  const chunks: Buffer[] = [];
  for await (const chunk of process.stdin) {
    chunks.push(chunk as Buffer);
  }
  const text = Buffer.concat(chunks).toString("utf8").trim();
  if (text === "") {
    writeEntry("[]");
    process.stdout.write("[]\n");
    return;
  }
  const rows = JSON.parse(text) as Row[];
  const seen = new Set<number>();
  const unique: Row[] = [];
  for (const row of rows) {
    if (!seen.has(row.id)) {
      seen.add(row.id);
      unique.push(row);
    }
  }
  // Relational comparison (not subtraction) keeps ordering exact and
  // obvious for negative ids and ids near the safe-integer extremes.
  unique.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  const out = JSON.stringify(unique);
  writeEntry(out);
  process.stdout.write(out + "\n");
}

main();
