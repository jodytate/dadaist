# Dadaist

Dadaist techniques. For Node.js.  
Fjord Ones. Hence quits Dada.  
dAdA. FoR tEcHnIqUeS NoDe.Js .  
or Node. techniques js Dada. F .  

## Installation

```bash
npm install dadaist
```

## Library usage

```js
const { cutShakeGently, removeStopwords } = require('dadaist');

const words = ['a', 'newspaper', 'cuts', 'the', 'poem', 'into', 'shards'];
const shuffled = cutShakeGently(words);

console.log(shuffled.join(' '));

// Variation without common English words
const filtered = removeStopwords(words);
const variation = cutShakeGently(filtered);
console.log(variation.join(' '));
```

`removeStopwords(words)` returns a new array and leaves the original unchanged.
It keeps the order and repetitions of the remaining words. The English filter
ignores capitalization but keeps punctuation attached, so it removes `The`
and keeps `the,`.

## CLI usage

```bash
npx dadaist --file ./input.txt
```

Following Tristan Tzara’s instructions below, Dadaist now shuffles every
word by default, including repeated words and common words like *the* and
*and*. It splits the text on whitespace and saves the result in `outputs/`.

For a variation that removes common English words before shuffling, use
`--remove-stopwords`. This restores the previous CLI behavior.

```bash
npx dadaist --file ./input.txt --remove-stopwords
```

## Source of the Technique

> 5\. manifesto on feeble love and bitter love
>
> VIII  
> To make a dadaist poem  
> Take a newspaper.  
> Take a pair of scissors.  
> Choose an article as long as you are planning to make your poem.  
> Cut out the article.  
> Then cut out each of the words that make up this article and put them in a bag.  
> Shake it gently.  
> Then take out the scraps one after the other in the order in which they left the bag.  
> Copy conscientiously.  
> The poem will be like you.  
> And here you are a writer, infinitely original and endowed with a sensibility that is charming though beyond the understanding of the vulgar.  

*Motherwell, The Dada Painters and Poets, pg 5*

## Development

Use Node.js 22 or later. From a fresh checkout, run:

```bash
npm ci
npm test
node example.js
```

`npm test` builds the TypeScript source in `src/` before running the JavaScript tests.
Run `npm run build` to regenerate the CommonJS files and type declarations in
`dist/` without running tests. `npm pack` builds and tests the package before
creating the tarball.
