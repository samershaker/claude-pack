# List and check the commands in a pack

Two new commands: see what a pack holds, and check it before sharing. Everything else stays as today.

**Decisions**
1. Project: "make a small change" (answered). Adds to: claude-pack.
2. The change: "yes" to `claude-pack list` (answered). The lead added `claude-pack validate`, from the tool's own roadmap, because the owner asked for "bigger and better".
3. List and missing pack: "yes" (answered).
4. Open: **validate stops with an error when it finds a problem (suggested)** or **it only warns**.

**You'll get**
- R1: `claude-pack list` shows each command's name, in the pack's order.
- R3: `claude-pack validate` says "Pack is valid", or lists every problem.
- R6: `init`, `--force` and `--version` work exactly as today.

The checker will test exactly this, nothing more.

---

## What the owner said
- S1: "look at all the repos that I have, make a small change, and tell me which one"
- S2: "yes" (to: add `claude-pack list`, one line per command name in the pack's order, and a clear error when there is no `claude-pack.json`)
- S3: "make these changes so that its bigger and better, you need to do a lot of the work and decision making"

## Goal
The owner can see which commands a pack holds and check a pack is sound before sharing it, without anything that works today changing. [S1, S2, S3]

## How we observe
Everything is seen as the output and exit result of the `claude-pack` command, run in a folder. No clock is read.

## Rules and examples

### R1: `claude-pack list` shows each command's name, one per line, in the order `claude-pack.json` lists them. [S2]
- **R1.E1 [new]** Starting from a `claude-pack.json` whose commands are deploy (deploy.md) then review (review.md). When the owner runs `claude-pack list`. Then it prints "deploy" then "review", one per line, and exits with 0.
- **R1.E2 [new]** Starting from a `claude-pack.json` whose commands list is empty. When the owner runs `claude-pack list`. Then it prints "No commands in claude-pack.json." and exits with 0.

### R2: Without a `claude-pack.json`, `list` and `validate` stop with a clear error. [S2]
- **R2.E1 [new, must NOT happen]** Starting from a folder with no `claude-pack.json`. When the owner runs `claude-pack list` or `claude-pack validate`. Then it prints "No claude-pack.json found. Run claude-pack init first.", exits with 1, and creates no file.
- **R2.E2 [new, must NOT happen]** Starting from a `claude-pack.json` that is not valid JSON. When the owner runs `claude-pack list`. Then it prints "claude-pack.json is not valid JSON." and exits with 1.

### R3: `claude-pack validate` checks a pack and says it is valid, or lists every problem. [S3]
- **R3.E1 [new]** Starting from a pack made by `claude-pack init` from `.claude/commands/deploy.md` (holding "# Deploy") and `review.md` (holding "# Review"). When the owner runs `claude-pack validate`. Then it prints "Pack is valid: 2 commands." and exits with 0.
- **R3.E2 [new]** Starting from a pack listing deploy (deploy.md) and review (review.md), where `.claude/commands/review.md` is missing. When the owner runs `claude-pack validate`. Then it prints "Problem: review: file .claude/commands/review.md is missing", then "1 problem found.", and exits with 1.

### R4: validate checks each command's file and name. [S3]
- **R4.E1 [new, must NOT happen]** Starting from a pack listing deploy (deploy.md), where `.claude/commands/deploy.md` exists but is empty. When the owner runs `claude-pack validate`. Then it prints "Problem: deploy: file .claude/commands/deploy.md is empty" and exits with 1.
- **R4.E2 [new, must NOT happen]** Starting from a pack listing a command named "Deploy Now" (file deploy-now.md, which exists and is not empty). When the owner runs `claude-pack validate`. Then it prints "Problem: Deploy Now: names use lowercase letters, digits and hyphens only" and exits with 1.
- **R4.E3 [new, must NOT happen]** Starting from a pack listing deploy twice. When the owner runs `claude-pack validate`. Then it prints "Problem: deploy: listed more than once" and exits with 1.

### R5: validate reports command files that the pack does not list, and counts every problem. [S3]
- **R5.E1 [new, must NOT happen]** Starting from a pack listing only deploy (deploy.md, not empty), and `.claude/commands/` also holding `review.md`. When the owner runs `claude-pack validate`. Then it prints "Problem: review.md is in .claude/commands but not in claude-pack.json" and exits with 1. A file not ending in `.md` is not reported.
- **R5.E2 [new]** Starting from a pack with an empty `deploy.md` and a missing `review.md`. When the owner runs `claude-pack validate`. Then it prints both problems, in the order the pack lists the commands, then "2 problems found.", and exits with 1.

### R6: Everything that works today keeps working exactly the same. [S3]
- **R6.E1 [keep]** Starting from a folder whose `.claude/commands` holds `review.md`, `deploy.md` and `notes.txt`. When the owner runs `claude-pack init`. Then it prints "Created claude-pack.json with 2 command(s):", "  - deploy", "  - review", and writes the same `claude-pack.json` as today.
- **R6.E2 [keep, must NOT happen]** Starting from a folder with no `.claude/commands`. When the owner runs `claude-pack init`. Then it prints "Error: No .claude/commands folder found." and exits with 1.
- **R6.E3 [keep]** Starting from any folder. When the owner runs `claude-pack --version`, or `claude-pack init --force` where `claude-pack.json` exists. Then it prints `0.1.0`, or overwrites without asking, as today.

### R7: The help lists the two new commands. [S2, S3]
- **R7.E1 [changed]** Starting from any folder. When the owner runs `claude-pack --help`. Then the commands listed are init, list, validate and help; init's line reads as today.
- **R7.E2 [new]** Starting from any folder. When the owner runs `claude-pack list --help` or `claude-pack validate --help`. Then each prints a one-line description of what it does and exits with 0.

## Not included
- Building, publishing or installing packs (later roadmap phases). [S3]
- Any change to `init` or to the format of `claude-pack.json`. [S3]

## Assumptions
- A1: validate stops with exit 1 when it finds any problem (Decision 4). If wrong: scripts that run validate would not stop on a bad pack. Risk: low.
- A2: Problems for listed commands come in the pack's order; unlisted files after them, in alphabetical order. Risk: low.
- A3: A command's file is `.claude/commands/<file>` as named in the pack. Risk: low.

## House-rule exceptions
- none

## Open questions
- none

## Checklist
- [x] every S line is cited somewhere below the ledger; every rule cites S, H or A
- [x] nothing in the promise lacks a source
- [x] 1 rule for a trivial request, otherwise 3 to 7; 2 or 3 examples each
- [x] every rule has a boundary or must NOT happen example
- [x] for a change, at least one keep example shows that what was not asked about stays the same
- [x] every example tagged new, changed or keep; times state the time zone (no clock is read)
- [x] every rule has an id and every example an id under its rule; `factory promise check` passes
- [x] for a change to a merged promise, old ids keep their meaning (first promise for this project)
- [x] every Touches item, high-risk assumption and expected left-out item is under Decisions
- [x] summary quotes only this file, under 150 words (counted)
- [x] every count, list or yes/no says who is included, what zero looks like, what partly done counts as, and what shows when data is missing
- [x] no open questions
