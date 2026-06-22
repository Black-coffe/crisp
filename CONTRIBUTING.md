# Contributing to Crisp

Thanks for helping make Crisp better! Bug reports, rule tweaks, and docs are all welcome.

## Ways to help

- **Detector accuracy** — report false positives / missed anti-patterns (include a minimal HTML/CSS snippet).
- **Design rules & playbooks** — refine the heuristics or the command guidance in `reference/`.
- **Docs & translations** — improve the README or the in-skill guidance.

## Project layout

```
.claude-plugin/marketplace.json     marketplace manifest
plugins/crisp/
├─ .claude-plugin/plugin.json        plugin manifest
├─ skills/crisp/
│  ├─ SKILL.md                       command router + design guidance
│  ├─ reference/*.md                 one playbook per command
│  ├─ scripts/                       detector engine + helpers
│  └─ node_modules/                  bundled deps (committed on purpose)
├─ agents/                           helper subagent (live mode)
└─ hooks/                            PostToolUse hook + quiet wrapper
```

## Local development

Requirements: **Node.js 18+** and **Claude Code**.

```bash
git clone https://github.com/Black-coffe/crisp
cd crisp

# Load the plugin for one Claude Code session (no install):
claude --plugin-dir ./plugins/crisp

# Run the detector directly on a file or directory:
node plugins/crisp/skills/crisp/scripts/detect.mjs --json path/to/file.html
```

The detector is deterministic and offline — no LLM, no API key.

## Dependencies

`plugins/crisp/skills/crisp/node_modules/` is **committed** because Claude Code plugins do not run `npm install`. If you change `package.json`, regenerate and commit it:

```bash
npm install --prefix plugins/crisp/skills/crisp
git add -f plugins/crisp/skills/crisp/node_modules
```

## Pull requests

- Keep changes focused; describe what you changed and how you tested it.
- For detector changes, include the before/after on a sample snippet.
- Open the PR against `main`.

## License

By contributing, you agree that your contributions are licensed under the **Apache License 2.0** (see [LICENSE](LICENSE) and [NOTICE](NOTICE)).
