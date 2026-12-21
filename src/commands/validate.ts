import * as fs from 'node:fs';
import * as path from 'node:path';
import { ManifestError, readManifest } from '../manifest-file.js';

const COMMANDS_DIR = '.claude/commands';
const NAME_PATTERN = /^[a-z0-9-]+$/;

/**
 * Checks claude-pack.json and the command files in .claude/commands.
 * Prints "Pack is valid: N command(s)." or every problem found.
 * Exit code is 1 when any problem is found.
 */
export function validateCommand(): void {
  const baseDir = process.cwd();

  let manifest;
  try {
    manifest = readManifest(baseDir);
  } catch (error) {
    if (error instanceof ManifestError) {
      console.error(error.message);
      process.exitCode = 1;
      return;
    }
    throw error;
  }

  const commandsPath = path.join(baseDir, COMMANDS_DIR);
  const problems: string[] = [];
  const seenNames = new Set<string>();
  const listedFiles = new Set<string>();

  // Problems for listed commands, in the order the pack lists them
  for (const cmd of manifest.commands) {
    listedFiles.add(cmd.file);

    if (!NAME_PATTERN.test(cmd.name)) {
      problems.push(`Problem: ${cmd.name}: names use lowercase letters, digits and hyphens only`);
    }

    if (seenNames.has(cmd.name)) {
      problems.push(`Problem: ${cmd.name}: listed more than once`);
      continue;
    }
    seenNames.add(cmd.name);

    const filePath = path.join(commandsPath, cmd.file);
    const relativeFile = `${COMMANDS_DIR}/${cmd.file}`;
    if (!fs.existsSync(filePath)) {
      problems.push(`Problem: ${cmd.name}: file ${relativeFile} is missing`);
    } else if (fs.readFileSync(filePath, 'utf8').trim().length === 0) {
      problems.push(`Problem: ${cmd.name}: file ${relativeFile} is empty`);
    }
  }

  // Command files that exist but are not listed, in alphabetical order
  if (fs.existsSync(commandsPath)) {
    const unlisted = fs
      .readdirSync(commandsPath)
      .filter(f => f.endsWith('.md') && !listedFiles.has(f))
      .sort();
    for (const file of unlisted) {
      problems.push(`Problem: ${file} is in ${COMMANDS_DIR} but not in claude-pack.json`);
    }
  }

  if (problems.length === 0) {
    const count = manifest.commands.length;
    console.log(`Pack is valid: ${count} ${count === 1 ? 'command' : 'commands'}.`);
    return;
  }

  for (const problem of problems) {
    console.log(problem);
  }
  console.log(problems.length === 1 ? '1 problem found.' : `${problems.length} problems found.`);
  process.exitCode = 1;
}
