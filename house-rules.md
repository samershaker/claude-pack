# House rules: claude-pack

- H1: claude-pack reads and writes only inside the folder it runs in; nothing is sent over the network. Example: starting from a pack, when any command runs, then no file outside the folder changes.
  - **Cannot be machine-proven yet.** The factory runs every test inside a box that blocks the network and any write outside the test's folder, and every test passed there. To check by hand: 1. Make a new empty folder with a `.claude/commands/review.md` inside. 2. Run `claude-pack init`, `claude-pack list` and `claude-pack validate` there. 3. Check that no new file appeared anywhere outside that folder.
- H2: claude-pack never deletes a command file. Example: starting from `.claude/commands/review.md`, when any command runs, then the file is still there.
