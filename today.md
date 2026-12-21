# Today: how claude-pack behaves (recorded 2026-12-20, updated 2026-12-21, by using it, version 0.1.0)

Recorded by building the tool (`npm ci`, `npm run build`) and running `node dist/cli.js` in empty test folders. No code was read for this file. The `list` and `validate` lines, the `--help` line and the lines on `init` were run on the installed version (commit 84e880a) on 2026-12-21.

- `claude-pack --help` prints the usage, the options `-V, --version` and `-h, --help`, and the commands `init [options]` ("Initialize a claude-pack.json from .claude/commands/ folder") `list` ("List the command names in claude-pack.json, in order"), `validate` ("Check claude-pack.json and its command files for problems") and `help [command]`.
- `claude-pack --version` prints `0.1.0`.
- `claude-pack init` in a folder with no `.claude/commands` folder prints "Error: No .claude/commands folder found." and "Run this command in a directory containing a .claude/commands folder.", and exits with 1.
- `claude-pack init` in a folder whose `.claude/commands` holds `review.md`, `deploy.md` and `notes.txt` prints "Created claude-pack.json with 2 command(s):", then "  - deploy" and "  - review", exits with 0, and writes `claude-pack.json` with `name` (the folder's name), `version` "1.0.0", `description` "", `author` "" and `commands` [{"name": "deploy", "file": "deploy.md"}, {"name": "review", "file": "review.md"}]. Files not ending in `.md` are left out.
- `claude-pack init` when `claude-pack.json` exists asks "claude-pack.json already exists. Overwrite? (y/N)"; answering n prints "Aborted." and leaves the file as it was.
- `claude-pack init --force` overwrites without asking.
- `claude-pack list` prints each command's name, one per line, in the order `claude-pack.json` lists them, and exits with 0. With an empty commands list it prints "No commands in claude-pack.json." and exits with 0.
- `claude-pack validate` on a sound pack prints "Pack is valid: 2 commands." (with the count) and exits with 0. An empty commands list is valid: "Pack is valid: 0 commands."
- `claude-pack validate` prints one "Problem: ..." line for each problem, then "1 problem found." or "4 problems found.", and exits with 1. The problems: "deploy: file .claude/commands/deploy.md is missing", "deploy: file .claude/commands/deploy.md is empty", "Deploy Now: names use lowercase letters, digits and hyphens only", "deploy: listed more than once", and "extra.md is in .claude/commands but not in claude-pack.json". A file not ending in `.md` is not reported.
- `list` and `validate` with no `claude-pack.json` print "No claude-pack.json found. Run claude-pack init first." and exit with 1. When the file is not valid JSON they print "claude-pack.json is not valid JSON." and exit with 1.
- `claude-pack list --help` and `claude-pack validate --help` each print the usage and a one-line description, and exit with 0.
