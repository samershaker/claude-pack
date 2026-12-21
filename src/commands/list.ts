import { ManifestError, readManifest } from '../manifest-file.js';

/**
 * Prints each command name in claude-pack.json, one per line, in manifest order.
 */
export function listCommand(): void {
  let manifest;
  try {
    manifest = readManifest(process.cwd());
  } catch (error) {
    if (error instanceof ManifestError) {
      console.error(error.message);
      process.exitCode = 1;
      return;
    }
    throw error;
  }

  if (manifest.commands.length === 0) {
    console.log('No commands in claude-pack.json.');
    return;
  }

  for (const cmd of manifest.commands) {
    console.log(cmd.name);
  }
}
