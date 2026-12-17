#!/usr/bin/env node

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { Command } from 'commander';
import { removeStopwords } from 'stopword';
import { cutShakeGently } from '../index.js';

interface Options {
  file: string;
  cwd?: string;
}

function runDada(options: Options) {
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
  const splitUp = input.match(/\S+/g) || [];
  const stopFiltered = removeStopwords(splitUp);
  const shuffled = cutShakeGently(stopFiltered);
  const newDadaist = shuffled.join(' ');

  const outputDirectory = path.join(cwd, 'outputs');
  fs.mkdirSync(outputDirectory, { recursive: true });
  const outputNumber = fs.readdirSync(outputDirectory)
    .map((fileName) => fileName.match(new RegExp(`^output-${dateStamp}-(\\d+)\\.txt$`)))
    .filter(match => match !== null)
    .reduce((highestNumber, match) => Math.max(highestNumber, Number(match[1])), 0) + 1;
  const outputFile = path.join(outputDirectory, `output-${dateStamp}-${outputNumber}.txt`);
  const prependText = `${formattedDate} ${os.EOL} ${os.EOL}`;

  fs.writeFile(outputFile, prependText + newDadaist, 'utf8', (error) => {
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
    .name('dadaist')
    .description('Generate Dadaist poetry from a text file')
    .requiredOption('-f, --file <path>', 'Path to the source text file')
    .action((options: Options) => {
      runDada({ file: options.file, cwd: process.cwd() });
    });

  program.parse(process.argv);
}

export = { runDada };
