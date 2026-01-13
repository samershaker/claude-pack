import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as fs from 'node:fs';
import * as path from 'node:path';
import * as os from 'node:os';
import { scanCommands, createManifest } from '../src/commands/init.js';

describe('claude-pack init', () => {
  let testDir: string;

  beforeEach(() => {
    // Create a fresh temp directory for each test
    testDir = fs.mkdtempSync(path.join(os.tmpdir(), 'claude-pack-test-'));
  });

  afterEach(() => {
    // Clean up temp directory
    fs.rmSync(testDir, { recursive: true, force: true });
  });

  describe('scanCommands', () => {
    it('should find all .md files in .claude/commands/', () => {
      // Setup: Create .claude/commands with some .md files
      const commandsDir = path.join(testDir, '.claude', 'commands');
      fs.mkdirSync(commandsDir, { recursive: true });
      fs.writeFileSync(path.join(commandsDir, 'command1.md'), '# Command 1');
      fs.writeFileSync(path.join(commandsDir, 'command2.md'), '# Command 2');
      fs.writeFileSync(path.join(commandsDir, 'nested-command.md'), '# Nested');

      // Execute
      const commands = scanCommands(testDir);

      // Verify
      expect(commands).toHaveLength(3);
      expect(commands.map(c => c.name)).toContain('command1');
      expect(commands.map(c => c.name)).toContain('command2');
      expect(commands.map(c => c.name)).toContain('nested-command');
    });

    it('should throw error when .claude/commands/ does not exist', () => {
      // testDir has no .claude/commands
      expect(() => scanCommands(testDir)).toThrow(/No .claude\/commands folder found/);
    });

    it('should throw error when no .md files exist', () => {
      // Setup: Create empty .claude/commands
      const commandsDir = path.join(testDir, '.claude', 'commands');
      fs.mkdirSync(commandsDir, { recursive: true });

      expect(() => scanCommands(testDir)).toThrow(/No .md files found/);
    });

    it('should ignore non-.md files', () => {
      // Setup: Create .claude/commands with mixed files
      const commandsDir = path.join(testDir, '.claude', 'commands');
      fs.mkdirSync(commandsDir, { recursive: true });
      fs.writeFileSync(path.join(commandsDir, 'command1.md'), '# Command 1');
      fs.writeFileSync(path.join(commandsDir, 'readme.txt'), 'readme');
      fs.writeFileSync(path.join(commandsDir, 'script.js'), 'code');

      const commands = scanCommands(testDir);

      expect(commands).toHaveLength(1);
      expect(commands[0].name).toBe('command1');
    });
  });

  describe('createManifest', () => {
    it('should create valid manifest structure', () => {
      const commands = [
        { name: 'test1', file: 'test1.md' },
        { name: 'test2', file: 'test2.md' },
      ];

      const manifest = createManifest(commands);

      expect(manifest).toHaveProperty('name');
      expect(manifest).toHaveProperty('version', '1.0.0');
      expect(manifest).toHaveProperty('description', '');
      expect(manifest).toHaveProperty('author', '');
      expect(manifest.commands).toEqual(commands);
    });
  });
});
