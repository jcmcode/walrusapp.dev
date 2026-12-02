import {
  ArrowUpRight,
  Download,
  GitBranch,
  Layers,
  Terminal,
  GitCompare,
  Gauge,
  RefreshCw,
  ShieldAlert,
  Check,
} from 'lucide-react';
import { AppPreview } from './components/AppPreview';
import { InstallCard } from './components/InstallCard';
import { WalrusLogo } from './components/WalrusLogo';
import { FEATURES, SHORTCUTS, WALRUS_LINKS, useLatestRelease } from './lib/walrus';

const FEATURE_ICONS = {
  'unified-chat': Layers,
  worktrees: GitBranch,
  terminals: Terminal,
  diffs: GitCompare,
  usage: Gauge,
  updates: RefreshCw,
} as const;

const INSTALL_STEPS = [
  'Verifies Apple Silicon Mac running macOS 14 or newer',
  'Installs missing prerequisites via Homebrew (git, tmux, Node.js 22+, optional gh)',
  'Optionally offers to install Claude Code or Codex if no agent CLI is found',
  'Downloads Walrus.zip into /Applications/Walrus.app without a Gatekeeper prompt',
  'Links the walrus-subagents skill and enables automatic Sparkle updates',
];

export default function App() {
  const release = useLatestRelease();

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      {/* Subtle top radial light */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(255,255,255,0.08),transparent)]"
      />

      {/* Minimal sticky navbar */}
      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#09090b]/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5">
          <a href="#" className="flex items-center gap-2.5 text-sm font-semibold tracking-tight">
            <WalrusLogo className="h-7 w-7 text-white" />
            <span>Walrus</span>
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] font-medium text-zinc-400">
              Beta
            </span>
          </a>

          <nav className="flex items-center gap-5 text-xs font-medium text-zinc-400">
            <a href="#features" className="hidden transition hover:text-zinc-100 sm:inline">
              Features
            </a>
            <a href="#install" className="hidden transition hover:text-zinc-100 sm:inline">
              Install
            </a>
            <a href="#shortcuts" className="hidden transition hover:text-zinc-100 sm:inline">
              Shortcuts
            </a>
            <a
              href={WALRUS_LINKS.repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-zinc-200 transition hover:border-white/20 hover:bg-white/[0.08]"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
            </a>
          </nav>
        </div>
      </header>

      <main className="relative mx-auto max-w-5xl px-5">
        {/* Hero */}
        <section className="pb-16 pt-16 text-center sm:pt-24">
          <div className="mb-6 flex justify-center">
            <a
              href={release.releaseUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 text-xs text-zinc-300 transition hover:border-white/20 hover:bg-white/[0.06]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span className="font-mono text-zinc-200">{release.tag}</span>
              <span className="text-zinc-500">·</span>
              <span className="text-zinc-400">Native macOS · Apple Silicon</span>
            </a>
          </div>

          <h1 className="mx-auto max-w-3xl text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            All your coding agents,
            <br />
            one native macOS workspace.
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-balance text-sm leading-relaxed text-zinc-400 sm:text-base">
            Work with Claude Code, Codex, Antigravity, and any{' '}
            <a
              href={WALRUS_LINKS.acp}
              target="_blank"
              rel="noreferrer"
              className="text-zinc-200 underline decoration-white/25 underline-offset-4 transition hover:decoration-white/60"
            >
              ACP agent
            </a>{' '}
            in one lightweight Swift app — with embedded libghostty terminals, git worktrees, and
            inline diffs.
          </p>

          {/* Primary Install Box */}
          <div id="install" className="mt-10 scroll-mt-24">
            <InstallCard release={release} />
          </div>

          {/* Direct quick links */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-zinc-400">
            <a
              href={WALRUS_LINKS.dmg}
              className="inline-flex items-center gap-1.5 text-zinc-200 transition hover:text-white"
            >
              <Download className="h-3.5 w-3.5 text-zinc-400" />
              Download Walrus.dmg ({release.dmgSizeLabel})
            </a>
            <span className="hidden text-zinc-700 sm:inline">•</span>
            <a
              href={WALRUS_LINKS.repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition hover:text-zinc-200"
            >
              Open source (MIT)
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <span className="hidden text-zinc-700 sm:inline">•</span>
            <span>Requires macOS 14+ &amp; one signed-in agent</span>
          </div>
        </section>

        {/* Workspace Preview */}
        <section className="pb-20 sm:pb-28">
          <AppPreview />
        </section>

        {/* Features */}
        <section id="features" className="scroll-mt-24 border-t border-white/[0.07] py-20">
          <div className="mb-10 max-w-xl">
            <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">Built native</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Fast, quiet, and built around real CLI tools.
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => {
              const Icon = FEATURE_ICONS[feature.id as keyof typeof FEATURE_ICONS];
              return (
                <div
                  key={feature.id}
                  className="surface-card flex flex-col justify-between rounded-2xl p-5 transition hover:border-white/[0.15]"
                >
                  <div>
                    <div className="mb-3.5 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.03] text-zinc-200">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="text-sm font-semibold text-zinc-100">{feature.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                      {feature.description}
                    </p>
                  </div>
                  <p className="mt-4 border-t border-white/[0.06] pt-3 font-mono text-[11px] text-zinc-500">
                    {feature.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Installer & Beta details */}
        <section className="border-t border-white/[0.07] py-20">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                What the installer does
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white">
                Up and running in one command.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                The shell installer inspects your Mac before changing anything, sets up missing
                dependencies, and keeps Walrus updated automatically through GitHub Releases.
              </p>

              <ul className="mt-6 space-y-3">
                {INSTALL_STEPS.map((step) => (
                  <li key={step} className="flex items-start gap-2.5 text-sm text-zinc-300">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-emerald-400">
                      <Check className="h-3 w-3" />
                    </span>
                    <span className="text-xs leading-relaxed sm:text-sm">{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <div className="surface-card rounded-2xl p-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-zinc-200">
                  <ShieldAlert className="h-4 w-4 text-amber-300" />
                  <span>Downloading the .dmg during beta</span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                  Walrus is in beta and isn&apos;t Apple-notarized yet. If you install via{' '}
                  <code className="text-zinc-300">Walrus.dmg</code>, macOS may block the first
                  launch: open{' '}
                  <span className="text-zinc-200">System Settings › Privacy &amp; Security</span> and
                  click <span className="text-zinc-200">Open Anyway</span> once. Installing with the{' '}
                  <code className="text-zinc-300">curl</code> command avoids Gatekeeper quarantine
                  automatically.
                </p>
              </div>

              <div className="surface-card rounded-2xl p-5">
                <p className="text-xs font-semibold text-zinc-200">Supported agents</p>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  Works out of the box with <span className="text-zinc-200">Claude Code</span>,{' '}
                  <span className="text-zinc-200">Codex</span>, and{' '}
                  <span className="text-zinc-200">Antigravity (agy)</span>. Add any custom ACP
                  agent in Settings or <code className="text-zinc-300">~/.config/walrus/config.json</code>.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Keyboard shortcuts */}
        <section id="shortcuts" className="scroll-mt-24 border-t border-white/[0.07] py-20">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                Keyboard first
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white">
                Essential shortcuts
              </h2>
            </div>
            <a
              href={WALRUS_LINKS.repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs text-zinc-400 transition hover:text-zinc-200"
            >
              Full docs on GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {SHORTCUTS.map((shortcut) => (
              <div
                key={shortcut.action}
                className="surface-card flex items-center justify-between rounded-xl px-4 py-3"
              >
                <span className="text-xs text-zinc-300 sm:text-sm">{shortcut.action}</span>
                <div className="flex items-center gap-1">
                  {shortcut.keys.map((key) => (
                    <kbd key={key} className="kbd-cap">
                      {key}
                    </kbd>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/[0.07] py-10">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-5 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <WalrusLogo className="h-5 w-5 text-zinc-300" />
            <span className="text-zinc-300">Walrus</span>
            <span>·</span>
            <span>MIT License</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={WALRUS_LINKS.repo}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-zinc-200"
            >
              GitHub
            </a>
            <a
              href={WALRUS_LINKS.releases}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-zinc-200"
            >
              Releases
            </a>
            <a
              href={WALRUS_LINKS.issues}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-zinc-200"
            >
              Issues
            </a>
            <a
              href={WALRUS_LINKS.acp}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-zinc-200"
            >
              ACP
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
