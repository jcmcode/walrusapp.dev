# walrusapp.dev

Download and landing site for [Walrus](https://github.com/jcmcode/walrus), a native macOS workspace for CLI coding agents.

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
