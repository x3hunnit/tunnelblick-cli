#!/usr/bin/env node

import program from '../src/cli.js';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uiMode = process.argv.includes('ui');

try {
  if (uiMode) {
    await import('../src/ui.js');
  } else {
    program.parse(process.argv);
  }
} catch (error) {
  console.error('Error:', error.message);
  process.exit(1);
}
