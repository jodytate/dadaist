#!/usr/bin/env node

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { Command } from 'commander';
import { cutShakeGently, removeStopwords } from '../index.js';

interface Options {
  file: string;
  cwd?: string;
  removeStopwords?: boolean;
}

function runAslibery(options: Options) {
  const { file, cwd = process.cwd() } = options;
  const date = new Date();
  const formattedDate = date.toLocaleString();
  const dateStamp = [
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
    date.getFullYear()
  ].join('');

  const inputFile = path.resolve(cwd, file);
  const input = fs.readFileSync(inputFile, 'utf8');
  const words = input.match(/\S+/g) || [];
  const shuffled = cutShakeGently(options.removeStopwords ? removeStopwords(words) : words);
  const shuffledText = shuffled.join(' ');

  const outputDirectory = path.join(cwd, 'outputs');
  fs.mkdirSync(outputDirectory, { recursive: true });
  const outputNumber = fs.readdirSync(outputDirectory)
    .map((fileName) => fileName.match(new RegExp(`^output-${dateStamp}-(\\d+)\\.txt$`)))
    .filter(match => match !== null)
    .reduce((highestNumber, match) => Math.max(highestNumber, Number(match[1])), 0) + 1;
  const outputFile = path.join(outputDirectory, `output-${dateStamp}-${outputNumber}.txt`);
  const prependText = `${formattedDate} ${os.EOL} ${os.EOL}`;

  fs.writeFile(outputFile, prependText + shuffledText, 'utf8', (error) => {
    if (error) {
      console.error(error);
      process.exitCode = 1;
    } else {
      console.log('file saved');
    }
  });
}

if (require.main === module) {
  const program = new Command();

  program
    .name('aslibery')
    .description('Shuffle every word in a text file by default, including repeated words')
    .requiredOption('-f, --file <path>', 'Path to the source text file')
    .option('--remove-stopwords', 'Remove common English words before shuffling')
    .action(runAslibery);

  program.parse(process.argv);
}

export = { runAslibery };
