# walrusapp.dev

Download and landing site for [Walrus](https://github.com/jcmcode/walrus), a native macOS workspace for CLI coding agents.

## Product screenshots

The homepage film shows one active conversation and threads from five agents in a sample project. It loops through the nine native themes in `src/lib/theme-reel.json`. The film holds each theme for four seconds, then wipes into the next over one second. Visitors can pause playback, step through stills or open the current image at full size. Reduced-motion preferences start the reel on a still.

To refresh the film, capture the same 1040 × 620 point workspace at Retina resolution in each native theme. Keep the project sidebar at 256 points so the phone crop frames its thread list. Replace the 2080 × 1240 lossless WebP files in `src/assets/themes/`, then run the renderer on macOS from the site checkout:

```sh
swift scripts/render-theme-reel.swift /tmp/new-walrus-reel.mp4
```

Use a new output filename. Check the loop, then replace `src/assets/walrus-themes.mp4` with the result.

Walrus also has a native snapshot runner for its feature panes. For example, capture the subagent and Git views from the app repository on a Mac with:

```sh
WALRUS_SNAPSHOT=/tmp/walrus-site-images WALRUS_SNAPSHOT_ONLY=Subagent,Diff WALRUS_SNAPSHOT_THEME=dark swift run Walrus
```

The feature guide shows `subagents-chat` and `diff` in Walrus, the split Markdown editor in Paper, `browser-pane` in Daylight and `ramble-board` in Abyss. Use sample projects and review captures at full size before adding them to the site.

## Local Development

```bash
pnpm install --frozen-lockfile
pnpm dev
```

## Build

```bash
pnpm build
pnpm preview
```

## Hosting on Cloudflare

Choose one target for the production domain (`pnpm-workspace.yaml` allows `esbuild`'s build script and skips `workerd`'s optional postinstall script so `pnpm install --frozen-lockfile` works cleanly in CI).

### Option 1: Cloudflare Workers (Static Assets)

Connect this repository to a Worker named `walrusapp-dev`. Set the build command to `pnpm build` and the deploy command to `pnpm exec wrangler deploy`. Wrangler reads the assets from `dist/` using `wrangler.jsonc`. Add `walrusapp.dev` as a custom domain under the Worker's **Settings → Domains & Routes**.

To build and deploy from an authenticated local checkout, run `pnpm run deploy`.

### Option 2: Cloudflare Pages

Connect this repository to a Pages project. Set the build command to `pnpm build` and the build output directory to `dist`. Pages publishes the build output automatically. Add `walrusapp.dev` under the Pages project's **Custom domains**.

### Post-deploy verification

Run these requests against the production domain and check the first response to each one.

```sh
for path in / /install.sh /download /dmg /github /downlaod; do
  curl -sS -o /dev/null -w "$path  %{http_code}  %{redirect_url}\n" "https://walrusapp.dev$path"
done
```

- [ ] `/` returns `200` and displays the Walrus homepage.
- [ ] `/install.sh` returns `302` to `https://raw.githubusercontent.com/jcmcode/walrus/main/scripts/install.sh`.
- [ ] `/download` and `/dmg` each return `302` to `https://github.com/jcmcode/walrus/releases/latest/download/Walrus.dmg`.
- [ ] `/github` returns `302` to `https://github.com/jcmcode/walrus`.
- [ ] `/downlaod` returns `404` and displays “Page not found.”
