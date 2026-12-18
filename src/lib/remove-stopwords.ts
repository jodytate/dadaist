import { removeStopwords as filterEnglish } from 'stopword';

export function removeStopwords(words: readonly string[]): string[] {
  if (!Array.isArray(words)) {
    throw new TypeError('removeStopwords expects an array of strings');
  }

  const tokens = [...words];
  if (tokens.some(word => typeof word !== 'string')) {
    throw new TypeError('removeStopwords expects an array of strings');
  }

  return filterEnglish(tokens);
}
