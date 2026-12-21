# Today: how claude-pack behaves (recorded 2026-12-20 by using it, version 0.1.0)

Recorded by building the tool (`npm ci`, `npm run build`) and running `node dist/cli.js` in empty test folders. No code was read for this file.

- `claude-pack --help` prints the usage, the options `-V, --version` and `-h, --help`, and the commands `init [options]` ("Initialize a claude-pack.json from .claude/commands/ folder") and `help [command]`.
- `claude-pack --version` prints `0.1.0`.
- `claude-pack init` in a folder with no `.claude/commands` folder prints "Error: No .claude/commands folder found." and "Run this command in a directory containing a .claude/commands folder.", and exits with 1.
- `claude-pack init` in a folder whose `.claude/commands` holds `review.md`, `deploy.md` and `notes.txt` prints "Created claude-pack.json with 2 command(s):", then "  - deploy" and "  - review", exits with 0, and writes `claude-pack.json` with `name` (the folder's name), `version` "1.0.0", `description` "", `author` "" and `commands` [{"name": "deploy", "file": "deploy.md"}, {"name": "review", "file": "review.md"}]. Files not ending in `.md` are left out.
- `claude-pack init` when `claude-pack.json` exists asks "claude-pack.json already exists. Overwrite? (y/N)"; answering n prints "Aborted." and leaves the file as it was.
- `claude-pack init --force` overwrites without asking.
- `claude-pack list` prints "error: unknown command 'list'" and exits with 1.
