# claude-pack

CLI tool to package, version, and distribute Claude Code command bundles.

## Installation

```bash
npm install -g claude-pack
```

## Usage

### Initialize a command pack

```bash
cd your-project  # must contain .claude/commands/
claude-pack init
```

Creates a `claude-pack.json` manifest:

```json
{
  "name": "your-project",
  "version": "1.0.0",
  "description": "",
  "author": "",
  "commands": [
    { "name": "my-command", "file": "my-command.md" }
  ]
}
```

## Roadmap

- [x] Phase 1: `claude-pack init` - Create manifest from commands folder
- [ ] Phase 2: `claude-pack build` - Package into distributable tarball
- [ ] Phase 3: `claude-pack validate` - Validate command syntax
- [ ] Phase 4: `claude-pack publish` - Publish to registry
- [ ] Phase 5: `claude-pack install` - Install from registry

## Development

```bash
npm install
npm run build
npm test
```

## License

MIT
