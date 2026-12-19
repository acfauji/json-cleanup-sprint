import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The judged text: a self-contained Node.js 22 program for the JSON cleanup task.
const SOLUTION = `const records = JSON.parse(require('node:fs').readFileSync(0, 'utf8'));

// Index by id in a single pass; the first record seen for an id wins.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Sort survivors by numeric id (negatives included) and write exactly that array.
const kept = [...firstById.values()].sort((a, b) => a.id - b.id);
process.stdout.write(JSON.stringify(kept));
`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeFileSync(join(outputDir, 'entry.txt'), SOLUTION);
