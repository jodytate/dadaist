function shuffle(words: readonly string[]): string[] {
  const shuffled = [...words];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Cut text at whitespace, shuffle the pieces, and join them with single spaces.
 * Repeated words and attached punctuation stay intact. Standalone punctuation
 * shuffles independently. Chance can leave the original order unchanged.
 * @throws TypeError if text is not a string.
 */
function cutShakeGently(text: string): string {
  if (typeof text !== 'string') {
    throw new TypeError('cutShakeGently expects a string');
  }

  const words = text.match(/\S+/g) || [];
  return shuffle(words).join(' ');
}

export = cutShakeGently;
