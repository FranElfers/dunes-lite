# AGENTS.md — dunes-lite

Notes for agents working on this theme mod for the Claude desktop/mobile apps.

## Layout

- `.claude-plugin/plugin.json` — name and version. Bump `version` on every release, or installed copies won't see an update.
- `.claude-plugin/marketplace.json` — makes this repo its own marketplace (`source: "./"`).
- `hooks/hooks.json` — points at `./register.tsx`.
- `hooks/register.tsx` — sets the colors at `session.start` and registers `/dunes` (`/dunes off`). Colors only: no backdrop, scene or glass.
- `hooks/weekly-limit.ts` — status line under the prompt: average % per day left of the weekly limit and % used in the last 24 h (history in `$.store`, key `weeklyHistory`); "Restante" only in the last 24 h before the reset. Called from `register.tsx`, not listed in `hooks.json`: 0.3.0 listed it as a second module and the theme stopped loading.
- `hooks/make-colors.js` / `.d.ts` — the design system's color helper, copied as-is. Never edit; recopy from the plugin-authoring skill when the build updates.

## Colors

- Always build colors with `makeColors`; hand-written token names paint nothing and fail silently.
- Check the palette in Node before shipping: no line in `problems` may start with `Desktop won't paint` (that makes Desktop ignore the whole theme). Other lines are minor and can stay.
- Both `light` and `dark` halves are given and `only` is left out, so the app picks the half by its own light/dark mode.
- Do not add `backdrop` (image, scene or glass) back: the theme is colors only by choice.
- Don't put `$.ui.status(set.reason)` at `session.start`: no app is attached yet, so it shows a stale "no attached desktop or mobile client" line.

## Testing

- Claude can't control the Claude app's own window (computer use refuses it). It can still read colors: capture the screen from PowerShell (`System.Drawing` `Graphics.CopyFromScreen` to a PNG in the scratchpad) and sample pixels with Python/PIL.
- Test changes without commit/push/restart through a local copy in the session's dev-mods folder (`~/.claude/dev-mods/<session-id>/dunes-lite-dev/`). It hot-reloads when the turn ends. Rename everything that would clash with the installed plugin: `name` in `plugin.json` to `dunes-lite-dev`, and the command to `dunes-dev`. Its theme is set after the installed one, so it wins until the session ends. One edit equals one reload, so it's one experiment per turn.
- `/custom-theme` (theme-examples plugin) clears any mod's theme, this one included. Run `/dunes` to bring it back.
- Never keep a dev copy under the same names as the installed plugin: both would register `/dunes`.
- The `claude` CLI isn't on PATH on this machine, so `claude plugin validate` and `claude plugin test` don't run.

## Releasing an update

1. Bump `version` in `.claude-plugin/plugin.json`, then commit and push to `main`.
2. Before pushing, check that no keys, internal URLs or private data are in the files.
3. Update the local marketplace copy: `git -C ~/.claude/plugins/marketplaces/dunes-lite pull --ff-only`.
4. **Restart the Claude desktop app.** It only re-reads marketplaces on startup, and there's no button to refresh one. Until the restart the plugin keeps showing the old version and its Update button stays greyed out.
5. In Plugins, press Update on `dunes-lite`, then open a new session.
