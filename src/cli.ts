#!/usr/bin/env node

import { Command } from 'commander';
import { initCommand } from './commands/init.js';
import { listCommand } from './commands/list.js';
import { validateCommand } from './commands/validate.js';

const program = new Command();

program
  .name('claude-pack')
  .description('Package, version, and distribute Claude Code command bundles')
  .version('0.1.0');

program
  .command('init')
  .description('Initialize a claude-pack.json from .claude/commands/ folder')
  .option('-f, --force', 'Overwrite existing claude-pack.json without prompting')
  .action(initCommand);

program
  .command('list')
  .description('List the command names in claude-pack.json, in order')
  .action(listCommand);

program
  .command('validate')
  .description('Check claude-pack.json and its command files for problems')
  .action(validateCommand);

program.parse();
