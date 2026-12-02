import { useEffect, useState } from 'react';

export const WALRUS_LINKS = {
  repo: 'https://github.com/jcmcode/walrus',
  releases: 'https://github.com/jcmcode/walrus/releases',
  issues: 'https://github.com/jcmcode/walrus/issues',
  dmg: 'https://github.com/jcmcode/walrus/releases/latest/download/Walrus.dmg',
  zip: 'https://github.com/jcmcode/walrus/releases/latest/download/Walrus.zip',
  installScript: 'https://raw.githubusercontent.com/jcmcode/walrus/main/scripts/install.sh',
  acp: 'https://agentclientprotocol.com',
  sparkle: 'https://sparkle-project.org',
} as const;

export const BASE_CURL_COMMAND = `curl -fsSL ${WALRUS_LINKS.installScript} | bash`;

export const SOURCE_BUILD_COMMAND =
  'git clone https://github.com/jcmcode/walrus.git && cd walrus && scripts/bundle.sh --install';

export interface ReleaseInfo {
  tag: string;
  version: string;
  dmgSizeLabel: string;
  releaseUrl: string;
}

const FALLBACK_RELEASE: ReleaseInfo = {
  tag: 'v0.1.44',
  version: '0.1.44',
  dmgSizeLabel: '13.0 MB',
  releaseUrl: `${WALRUS_LINKS.releases}/latest`,
};

function formatMegabytes(bytes: number): string {
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function useLatestRelease(): ReleaseInfo {
  const [release, setRelease] = useState<ReleaseInfo>(FALLBACK_RELEASE);

  useEffect(() => {
    const controller = new AbortController();

    fetch('https://api.github.com/repos/jcmcode/walrus/releases/latest', {
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data || typeof data.tag_name !== 'string') return;
        const dmgAsset = Array.isArray(data.assets)
          ? data.assets.find((asset: { name?: string }) => asset.name === 'Walrus.dmg')
          : null;

        setRelease({
          tag: data.tag_name,
          version: data.tag_name.replace(/^v/, ''),
          dmgSizeLabel:
            typeof dmgAsset?.size === 'number'
              ? formatMegabytes(dmgAsset.size)
              : FALLBACK_RELEASE.dmgSizeLabel,
          releaseUrl:
            typeof data.html_url === 'string' ? data.html_url : FALLBACK_RELEASE.releaseUrl,
        });
      })
      .catch(() => {
        // Keep fallback values cleanly on offline or rate-limited requests.
      });

    return () => controller.abort();
  }, []);

  return release;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  detail: string;
}

export const FEATURES: FeatureItem[] = [
  {
    id: 'unified-chat',
    title: 'One chat for every agent',
    description:
      'Claude Code, Codex, Antigravity (agy), and any ACP agent share one clean native chat with streaming markdown, thinking, tool calls, plans, and inline diffs.',
    detail: 'Model, mode & effort pickers',
  },
  {
    id: 'worktrees',
    title: 'Projects, splits & worktrees',
    description:
      'Add repos, run multiple threads per agent, and spin up fresh git worktrees on demand. Drag sessions to split panes, group threads, and restore layouts automatically.',
    detail: 'Instant project switching',
  },
  {
    id: 'terminals',
    title: 'Real terminals underneath',
    description:
      'Embedded libghostty terminals backed by a private tmux socket survive app restarts. Flip any thread between Chat and its native TUI on the exact same session.',
    detail: '⌘J terminal · ⇧⌘T Chat ↔ TUI',
  },
  {
    id: 'diffs',
    title: 'Diff panel & PR status',
    description:
      'Inspect changed files with unified diffs, stage, unstage, or discard hunks beside the conversation, and track live GitHub PR and CI badges via gh.',
    detail: '⇧⌘D toggle diff',
  },
  {
    id: 'usage',
    title: 'Usage & native notifications',
    description:
      'See Claude and Codex session limits right in the sidebar. Get macOS notifications, dock badges, and a menu bar extra the moment an agent needs your input.',
    detail: '⌘K command palette',
  },
  {
    id: 'updates',
    title: 'Quiet auto-updates',
    description:
      'Updates automatically from GitHub Releases with Sparkle. A background helper keeps active turns, queued prompts, and subagents alive while Walrus restarts.',
    detail: 'Zero interrupted turns',
  },
];

export interface ShortcutItem {
  keys: string[];
  action: string;
}

export const SHORTCUTS: ShortcutItem[] = [
  { keys: ['⌘', 'N'], action: 'New thread' },
  { keys: ['⌘', 'O'], action: 'Add project' },
  { keys: ['⌘', 'K'], action: 'Command palette' },
  { keys: ['⌘', 'J'], action: 'Toggle embedded terminal' },
  { keys: ['⇧', '⌘', 'T'], action: 'Switch between Chat and Terminal UI' },
  { keys: ['⇧', '⌘', 'D'], action: 'Toggle diff panel' },
  { keys: ['⌘', '1–9'], action: 'Jump to thread in active project' },
  { keys: ['⌃', '1–9'], action: 'Switch to project N' },
  { keys: ['⌘', 'F'], action: 'Filter threads' },
  { keys: ['⌘', '.'], action: 'Stop active turn' },
];
