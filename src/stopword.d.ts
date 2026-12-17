// @types/stopword targets v2. Only the default English filter is used in v3.
declare module 'stopword' {
  export function removeStopwords(tokens: string[]): string[];
}
