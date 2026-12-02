import { useEffect, useState } from 'react';

export const WALRUS_LINKS = {
  repo: 'https://github.com/jcmcode/walrus',
  releases: 'https://github.com/jcmcode/walrus/releases',
  issues: 'https://github.com/jcmcode/walrus/issues',
  dmg: 'https://github.com/jcmcode/walrus/releases/latest/download/Walrus.dmg',
  zip: 'https://github.com/jcmcode/walrus/releases/latest/download/Walrus.zip',
  installerSource: 'https://github.com/jcmcode/walrus/blob/main/scripts/install.sh',
  shortcutsDocs: 'https://github.com/jcmcode/walrus#keys',
  installScript: 'https://raw.githubusercontent.com/jcmcode/walrus/main/scripts/install.sh',
  acp: 'https://agentclientprotocol.com',
  sparkle: 'https://sparkle-project.org',
} as const;

export const BASE_CURL_COMMAND = `curl -fsSL ${WALRUS_LINKS.installScript} | bash`;

export const SOURCE_BUILD_COMMAND =
  'git clone https://github.com/jcmcode/walrus.git && cd walrus && scripts/bundle.sh --install';

export interface ReleaseInfo {
  status: 'loading' | 'loaded' | 'fallback';
  tag: string | null;
  versionLabel: string;
  dmgUrl: string | null;
  dmgSizeLabel: string | null;
  zipUrl: string | null;
  zipSizeLabel: string | null;
  releaseUrl: string;
}

const INITIAL_RELEASE: ReleaseInfo = {
  status: 'loading',
  tag: null,
  versionLabel: 'Latest release',
  dmgUrl: WALRUS_LINKS.dmg,
  dmgSizeLabel: null,
  zipUrl: WALRUS_LINKS.zip,
  zipSizeLabel: null,
  releaseUrl: `${WALRUS_LINKS.releases}/latest`,
};

interface ReleaseAsset {
  name: string;
  browser_download_url?: string;
  size?: number;
}

function assetSize(asset?: ReleaseAsset): string | null {
  return typeof asset?.size === 'number' ? `${(asset.size / 1_000_000).toFixed(1)} MB` : null;
}

export function useLatestRelease(): ReleaseInfo {
  const [release, setRelease] = useState<ReleaseInfo>(INITIAL_RELEASE);

  useEffect(() => {
    const controller = new AbortController();

    async function loadRelease() {
      try {
        const res = await fetch('https://api.github.com/repos/jcmcode/walrus/releases/latest', {
          headers: { Accept: 'application/vnd.github+json' },
          signal: controller.signal,
        });
        if (!res.ok) throw new Error('Release unavailable');
        const data = await res.json();
        if (typeof data?.tag_name !== 'string' || !data.tag_name ||
            typeof data.html_url !== 'string' || !data.html_url) {
          throw new Error('Incomplete release metadata');
        }

        const assets: ReleaseAsset[] = Array.isArray(data.assets) ? data.assets : [];
        const dmg = assets.find((asset) => asset.name === 'Walrus.dmg');
        const zip = assets.find((asset) => asset.name === 'Walrus.zip');
        if (!controller.signal.aborted) {
          setRelease({
            status: 'loaded',
            tag: data.tag_name,
            versionLabel: data.tag_name,
            dmgUrl: dmg?.browser_download_url || null,
            dmgSizeLabel: assetSize(dmg),
            zipUrl: zip?.browser_download_url || null,
            zipSizeLabel: assetSize(zip),
            releaseUrl: data.html_url,
          });
        }
      } catch {
        if (!controller.signal.aborted) setRelease({ ...INITIAL_RELEASE, status: 'fallback' });
      }
    }

    void loadRelease();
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
