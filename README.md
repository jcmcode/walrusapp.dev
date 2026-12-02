# walrusapp.dev

Download and landing site for [Walrus](https://github.com/jcmcode/walrus), a native macOS workspace for CLI coding agents.

## Local Development

```bash
pnpm install
pnpm dev
```

## Build

```bash
pnpm build
pnpm preview
```

## Hosting on Cloudflare

This repo is configured for both **Cloudflare Workers (Static Assets)** and **Cloudflare Pages**:

### Option 1: Cloudflare Pages / Workers Git Integration (Recommended)
1. Connect `jcmcode/walrusapp.dev` in the Cloudflare Dashboard.
2. Build command: `pnpm build`
3. Build output directory: `dist`
4. Bind the custom domain `walrusapp.dev`.

### Option 2: Deploy via Wrangler CLI
```bash
pnpm deploy
```

`public/_redirects` also exposes clean shortcut URLs once hosted:
- `/install.sh` → latest Walrus install script
- `/download` and `/dmg` → latest `Walrus.dmg` release
- `/github` → `https://github.com/jcmcode/walrus`
