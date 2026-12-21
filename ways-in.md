# Ways in: claude-pack

One command, `claude-pack`, run in the folder that holds the pack. It is a Node.js program; build it with `npm ci` then `npm run build`, and run `node dist/cli.js` as `claude-pack`. No clock is read and nothing goes over the network.

- `claude-pack --help`, `claude-pack --version`
- `claude-pack init [--force]`: create `claude-pack.json` from `.claude/commands/*.md`.
- `claude-pack list`: show the commands in `claude-pack.json`.
- `claude-pack validate`: check the pack.

Exit result 0 means success; 1 means an error or a problem found.

How the factory builds and runs it:

- build: `npm ci`
- build: `npm run build`
- run: `node dist/cli.js`
