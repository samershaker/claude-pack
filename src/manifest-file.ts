import * as fs from 'node:fs';
import * as path from 'node:path';
import type { ClaudePackManifest } from './types.js';

export const MANIFEST_FILE = 'claude-pack.json';

/**
 * Raised when claude-pack.json is missing, unreadable, or malformed.
 * The message is meant to be shown to the user as-is.
 */
export class ManifestError extends Error {}

/**
 * Reads and parses claude-pack.json in baseDir.
 * Throws ManifestError when the file is missing or not a usable manifest.
 */
export function readManifest(baseDir: string): ClaudePackManifest {
  const manifestPath = path.join(baseDir, MANIFEST_FILE);

  if (!fs.existsSync(manifestPath)) {
    throw new ManifestError(`No ${MANIFEST_FILE} found. Run claude-pack init first.`);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  } catch {
    throw new ManifestError(`${MANIFEST_FILE} is not valid JSON.`);
  }

  const commands = (parsed as { commands?: unknown } | null)?.commands;
  if (!Array.isArray(commands)) {
    throw new ManifestError(`${MANIFEST_FILE} has no commands list.`);
  }

  for (const entry of commands) {
    const e = entry as { name?: unknown; file?: unknown } | null;
    if (!e || typeof e.name !== 'string' || typeof e.file !== 'string') {
      throw new ManifestError(`${MANIFEST_FILE} has a command without a name or file.`);
    }
  }

  return parsed as ClaudePackManifest;
}
