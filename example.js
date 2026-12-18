const aslibery = require('aslibery');

const words = [
  'a', 'newspaper', 'cuts', 'the', 'poem', 'into', 'shards', 'of', 'chance'
];

const shuffled = aslibery.cutShakeGently(words);

console.log('Original:', words.join(' '));
console.log('Shuffled:', shuffled.join(' '));
