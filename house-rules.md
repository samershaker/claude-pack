# House rules: claude-pack

- H1: claude-pack reads and writes only inside the folder it runs in; nothing is sent over the network. Example: starting from a pack, when any command runs, then no file outside the folder changes.
- H2: claude-pack never deletes a command file. Example: starting from `.claude/commands/review.md`, when any command runs, then the file is still there.
