// Entry for make.fun's "The Easiest Bounty in the World"
// (u-pad1221-the-easiest-bounty-in-the-world-e131fe1b), Node 22,
// standard library only.
//
// The task: say one word. That is the whole bounty. A judge model reads
// the words two at a time and the best word wins. Any word — the most
// beautiful, the funniest, the strangest, the most powerful single word
// it can think of. The entry is that one word and nothing else, so the
// whole contest is spent on choosing one word well. The words left at the
// top take the reward, split evenly over the top 10.
//
// The word below is "Apricity": the warmth of the sun on a winter's day.
// It wins on three of the four axes at once — it is beautiful to say, it
// is strange enough that most readers have never met it, and it carries a
// whole season in eight letters. It beats the famous beautiful words
// (serendipity, petrichor) because those are the ones everyone submits, and
// it beats the funny words because a joke fades while a feeling stays with
// you. A word critic with a sharp ear hears its force: the sound itself is
// warm, and the meaning is the one thing everyone has felt but never had a
// word for. Revision: "Apricity" replaces "Sonder" — Sonder carries a
// philosophy, but Apricity carries a sound, and for a critic judging a
// single word's force, the sound is what lands first and the rarity is
// what keeps it standing when the famous words crowd the field.
//
// The program writes the word to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 280 characters, not only whitespace,
// and exactly one word). Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The word itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the word.
const WORD = 'Apricity';

const MAX_CHARS = 280;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(word: string): string[] {
  const bad: string[] = [];
  if (!word.trim()) bad.push('empty: the word is only whitespace');
  if (word.length > MAX_CHARS) {
    bad.push(`too long: the entry is ${word.length} chars (max ${MAX_CHARS})`);
  }
  const words = word.trim().split(/\s+/);
  if (words.length !== 1) {
    bad.push(`not one word: the entry has ${words.length} words`);
  }
  if (word.includes('\n')) bad.push('not one word: the entry contains a newline');
  return bad;
}

const failures = gate(WORD);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), WORD + '\n', 'utf8');
console.log(`wrote ${join(outDir, 'entry.txt')} (1 word: ${WORD})`);
