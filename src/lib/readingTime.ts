// Reading time of a Markdown body, in whole minutes.

const WORDS_PER_MINUTE = 200;

/** Rounds up, and is at least 1. A word is any run of text with a letter or a digit in it. */
export function readingMinutes(body: string): number {
  const words = body.match(/\S*[\p{L}\p{N}]\S*/gu) ?? [];
  return Math.max(1, Math.ceil(words.length / WORDS_PER_MINUTE));
}
