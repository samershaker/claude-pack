/**
 * Command entry in the manifest
 */
export interface CommandEntry {
  name: string;
  file: string;
}

/**
 * claude-pack.json manifest structure
 */
export interface ClaudePackManifest {
  name: string;
  version: string;
  description: string;
  author: string;
  commands: CommandEntry[];
}
