#!/usr/bin/env node
/**
 * Plugin PostToolUse hook wrapper.
 *
 * Forces the detector hook into "quiet" mode (speak only when it finds
 * something; stay silent on clean edits), then delegates to the real hook.
 * The PostToolUse event arrives on stdin and is consumed by the imported
 * module, which runs in this same process. Located via a relative import so
 * it works regardless of cwd or where the plugin is installed.
 */
if (!process.env.IMPECCABLE_HOOK_QUIET) process.env.IMPECCABLE_HOOK_QUIET = '1';
await import('../skills/crisp/scripts/hook.mjs');
