#!/usr/bin/env node

import { Command } from 'commander';
import { initCommand } from './commands/init.js';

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

program.parse();
