<div align="center">

# ✨ Crisp

**Design quality for AI-built UIs.**
Catch the "AI look", ship intentional craft — right inside Claude Code.

[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%E2%89%A518-339933.svg?logo=node.js&logoColor=white)](https://nodejs.org)
[![Claude Code plugin](https://img.shields.io/badge/Claude%20Code-plugin-d97757.svg)](https://docs.claude.com/en/docs/claude-code)
[![Local & private](https://img.shields.io/badge/100%25-local-success.svg)](#-privacy)

<br/>

<img src="assets/demo.svg" alt="Crisp catching AI design tells and polishing them away" width="760">

</div>

---

Crisp adds a `/crisp` command (plus 24 focused sub-commands) and a **silent, deterministic detector** that quietly reviews your UI edits as you make them — flagging the tells of AI-generated design (purple-on-cyan gradients, gradient text, look-alike card grids, cramped spacing, low contrast, generic fonts…) and guiding you toward something that looks **intentional**.

- 🎯 **24 design commands** — audit, critique, polish, typeset, layout, colorize, craft, live, and more.
- 🤫 **Passive guardrail** — a `PostToolUse` hook runs the detector on every UI edit and speaks **only when it finds something**.
- 🔒 **Fully local** — deterministic engine, no LLM, no API key, **no network calls**.
- 🌍 **Speaks your language** — written in English, but replies in whatever language you type.
- 🔌 **Zero-config install** — a Claude Code plugin; no installer, no path editing, deps bundled.

## 🚀 Install

> **Requirements:** Node.js 18+ and Claude Code (CLI or Desktop).

**From GitHub:**
```text
/plugin marketplace add https://github.com/Black-coffe/crisp
/plugin install crisp@crisp
```

**From a local clone / unzip:**
```text
/plugin marketplace add /absolute/path/to/crisp
/plugin install crisp@crisp
```

**Try it for one session (no install):**
```text
claude --plugin-dir /absolute/path/to/crisp/plugins/crisp
```

Then **restart Claude Code**. Done.

## 🎛️ Commands

Run `/crisp` for a context-aware menu, or jump straight in:

| Group | Commands |
|---|---|
| **Plan / build** | `craft` · `shape` · `init` · `document` · `extract` |
| **Evaluate** | `audit` (a11y / perf / responsive) · `critique` (scored UX review) |
| **Refine** | `polish` · `bolder` · `quieter` · `distill` · `harden` · `onboard` |
| **Enhance** | `animate` · `colorize` · `typeset` · `layout` · `delight` · `overdrive` |
| **Fix** | `clarify` · `adapt` · `optimize` |
| **Iterate** | `live` (in-browser variants) |

```text
/crisp audit src/components/Pricing.tsx
/crisp critique the dashboard
/crisp polish
```

## 🤫 The silent detector

Just edit your UI files. After each change Crisp runs a deterministic check across **40+ design anti-patterns** and surfaces findings to the agent **only when there are any** — otherwise it stays quiet. It never blocks your work.

Want it off for a repo or a file? Use `/crisp hooks` or an inline waiver — Crisp prefers the narrowest exception and never silences a real issue without your say-so.

## 🧭 Per-project setup

Run `/crisp init` once in a project to generate a `PRODUCT.md` (who/what/why) and an optional `DESIGN.md` (your visual system). With a `DESIGN.md`, the detector additionally flags fonts, colors, and radii that drift from **your** documented system. These files live in the project — nothing project-specific is global.

## 🌍 Language

The skill is written in English for portability, but it instructs Claude to **reply in the language you write in**. Code, identifiers, and design tokens stay English. No setting to flip.

## 🖼️ Optional: browser features

URL scanning, `live` overlay mode, and the browser-evidence parts of `/crisp critique` use Puppeteer, which is **not bundled** (Chromium is ~150 MB). Enable it when you want it:

```text
npm install puppeteer --prefix "<plugin-dir>/skills/crisp"
```

`<plugin-dir>` is where Claude Code installed the plugin. Everything else — file/dir detection, the hook, and all command guidance — works without it.

## 🔒 Privacy

100% local. The detector is **deterministic** — no model, no API key, and **no outbound network calls**; its only runtime dependencies are HTML/CSS parsers. Nothing about your code or your pages ever leaves your machine.

## ♻️ Update / uninstall

- **Update:** `git pull` (or re-add the marketplace), then reinstall the plugin.
- **Uninstall:** `/plugin uninstall crisp@crisp` and `/plugin marketplace remove crisp`.

## 📄 License

Released under the **Apache License 2.0** — see [LICENSE](LICENSE) and [NOTICE](NOTICE).
