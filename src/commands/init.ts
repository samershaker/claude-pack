import * as fs from 'node:fs';
import * as path from 'node:path';
import * as readline from 'node:readline';
import type { ClaudePackManifest, CommandEntry } from '../types.js';

const COMMANDS_DIR = '.claude/commands';
const MANIFEST_FILE = 'claude-pack.json';

interface InitOptions {
  force?: boolean;
}

/**
 * Scans the .claude/commands directory and returns command entries
 */
export function scanCommands(baseDir: string): CommandEntry[] {
  const commandsPath = path.join(baseDir, COMMANDS_DIR);

  if (!fs.existsSync(commandsPath)) {
    throw new Error(
      `No ${COMMANDS_DIR} folder found.\n` +
      `Run this command in a directory containing a ${COMMANDS_DIR} folder.`
    );
  }

  const files = fs.readdirSync(commandsPath);
  const mdFiles = files.filter(f => f.endsWith('.md'));

  if (mdFiles.length === 0) {
    throw new Error(
      `No .md files found in ${COMMANDS_DIR}.\n` +
      `Add some command files before running init.`
    );
  }

  return mdFiles.map(file => ({
    name: path.basename(file, '.md'),
    file: file
  }));
}

/**
 * Creates a manifest object from scanned commands
 */
export function createManifest(commands: CommandEntry[]): ClaudePackManifest {
  const dirName = path.basename(process.cwd());

  return {
    name: dirName,
    version: '1.0.0',
    description: '',
    author: '',
    commands
  };
}

/**
 * Prompts user for yes/no confirmation
 */
async function confirm(question: string): Promise<boolean> {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  return new Promise(resolve => {
    rl.question(`${question} (y/N) `, answer => {
      rl.close();
      resolve(answer.toLowerCase() === 'y' || answer.toLowerCase() === 'yes');
    });
  });
}

/**
 * Main init command handler
 */
export async function initCommand(options: InitOptions): Promise<void> {
  const cwd = process.cwd();
  const manifestPath = path.join(cwd, MANIFEST_FILE);

  // Check if manifest already exists
  if (fs.existsSync(manifestPath) && !options.force) {
    const shouldOverwrite = await confirm(
      `${MANIFEST_FILE} already exists. Overwrite?`
    );
    if (!shouldOverwrite) {
      console.log('Aborted.');
      return;
    }
  }

  try {
    // Scan for commands
    const commands = scanCommands(cwd);

    // Create manifest
    const manifest = createManifest(commands);

    // Write manifest file
    fs.writeFileSync(
      manifestPath,
      JSON.stringify(manifest, null, 2) + '\n'
    );

    console.log(`Created ${MANIFEST_FILE} with ${commands.length} command(s):`);
    commands.forEach(cmd => {
      console.log(`  - ${cmd.name}`);
    });

  } catch (error) {
    if (error instanceof Error) {
      console.error(`Error: ${error.message}`);
      process.exit(1);
    }
    throw error;
  }
}
