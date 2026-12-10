# dunes-lite

A theme for the Claude desktop and mobile apps: dithered sand dunes under a terracotta sun. It has a day and a night version and follows the app's light or dark mode on its own. The scene is still (no animation) and the panels use glass with no blur, so it stays fast.

- `/dunes` turns the theme on, `/dunes off` turns it off. The choice is remembered across sessions.
- `/custom-theme` replaces it; run `/dunes` to bring it back.
- Under the prompt: the % of the weekly limit left per day, the % used in the last 24 h, and the context used in thousands of tokens.

## Install

At the prompt of a terminal session:

```
/plugin install dunes-lite --marketplace FranElfers/dunes-lite
```

Answer `y` to add the marketplace, then pick a scope (user scope loads it in every session).

From a shell:

```bash
claude plugin install dunes-lite --marketplace FranElfers/dunes-lite
```

In the desktop app: click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `FranElfers/dunes-lite`, then **Add plugin**.

## Update

When a new version is out:

- Terminal: run `/plugin`, pick `dunes-lite`, choose **Update**, then start a new session.
- Desktop app: restart the app (it only re-reads marketplaces on startup), open **Plugins**, press **Update** on `dunes-lite`, then open a new session.

From a shell: `claude plugin update dunes-lite`.

## Changing the scene

The scene is generated: edit `gen-dunes.mjs`, then run

```bash
node gen-dunes.mjs dunes.png hooks/scene.ts
```

It writes `hooks/scene.ts` (the SVG the theme draws, with both palettes) plus a day and a night PNG preview.
