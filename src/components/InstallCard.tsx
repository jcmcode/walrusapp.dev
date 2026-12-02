import { useState } from 'react';
import { Check, Copy, Download, Terminal, Wrench } from 'lucide-react';
import {
  BASE_CURL_COMMAND,
  SOURCE_BUILD_COMMAND,
  WALRUS_LINKS,
  type ReleaseInfo,
} from '../lib/walrus';

type InstallTab = 'curl' | 'dmg' | 'source';
type CurlFlag = 'default' | '--check' | '--skip-deps';

interface InstallCardProps {
  release: ReleaseInfo;
}

const FLAG_OPTIONS: { value: CurlFlag; label: string; hint: string }[] = [
  {
    value: 'default',
    label: 'Full setup',
    hint: 'Checks requirements, installs missing Homebrew deps, and puts Walrus.app in /Applications.',
  },
  {
    value: '--check',
    label: '--check',
    hint: 'Dry run — previews what your Mac already has and what would be installed.',
  },
  {
    value: '--skip-deps',
    label: '--skip-deps',
    hint: 'Installs or updates /Applications/Walrus.app only without touching system packages.',
  },
];

export function InstallCard({ release }: InstallCardProps) {
  const [tab, setTab] = useState<InstallTab>('curl');
  const [flag, setFlag] = useState<CurlFlag>('default');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const curlCommand =
    flag === 'default' ? BASE_CURL_COMMAND : `${BASE_CURL_COMMAND} -s -- ${flag}`;

  const activeFlagHint = FLAG_OPTIONS.find((item) => item.value === flag)?.hint ?? '';

  async function handleCopy(text: string, key: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    } catch {
      // Fallback for restricted clipboard environments
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    }
  }

  return (
    <div className="surface-card mx-auto w-full max-w-2xl overflow-hidden rounded-2xl shadow-[0_24px_80px_-32px_rgba(0,0,0,0.9)]">
      {/* Segmented header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-white/[0.02] px-3 py-2.5 sm:px-4">
        <div
          role="tablist"
          aria-label="Installation methods"
          className="inline-flex items-center gap-1 rounded-lg bg-black/40 p-1 ring-1 ring-white/[0.07]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'curl'}
            onClick={() => setTab('curl')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition ${
              tab === 'curl'
                ? 'bg-white text-zinc-950 shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Terminal className="h-3.5 w-3.5" />
            Terminal
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'dmg'}
            onClick={() => setTab('dmg')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition ${
              tab === 'dmg'
                ? 'bg-white text-zinc-950 shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Download className="h-3.5 w-3.5" />
            Disk Image
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'source'}
            onClick={() => setTab('source')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition ${
              tab === 'source'
                ? 'bg-white text-zinc-950 shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Wrench className="h-3.5 w-3.5" />
            From Source
          </button>
        </div>

        <span className="hidden text-xs text-zinc-500 sm:inline">
          Apple Silicon · macOS 14+
        </span>
      </div>

      {/* Body */}
      <div className="p-4 sm:p-5">
        {tab === 'curl' && (
          <div className="space-y-3.5">
            <div className="group flex items-center gap-2 rounded-xl border border-white/[0.09] bg-[#08080a] px-3.5 py-3">
              <span className="select-none font-mono text-xs text-zinc-500">$</span>
              <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap text-left text-[13px] text-zinc-100">
                {curlCommand}
              </code>
              <button
                type="button"
                onClick={() => handleCopy(curlCommand, 'curl')}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.06] px-2.5 py-1.5 text-xs font-medium text-zinc-100 transition hover:border-white/20 hover:bg-white/[0.11] active:scale-[0.98]"
                aria-label="Copy install command"
              >
                {copiedKey === 'curl' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-zinc-300" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-1.5">
                {FLAG_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setFlag(option.value)}
                    className={`rounded-md px-2 py-1 font-mono text-[11px] transition ${
                      flag === option.value
                        ? 'border border-white/20 bg-white/10 text-zinc-100'
                        : 'border border-transparent bg-white/[0.03] text-zinc-400 hover:bg-white/[0.06] hover:text-zinc-200'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
              <span className="text-[11px] text-zinc-500">
                No Gatekeeper prompt · auto-updates via Sparkle
              </span>
            </div>

            <p className="text-left text-xs leading-relaxed text-zinc-400">{activeFlagHint}</p>
          </div>
        )}

        {tab === 'dmg' && (
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="space-y-1 text-left">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-zinc-100">Walrus.dmg</span>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-zinc-300">
                  {release.tag}
                </span>
                <span className="text-xs text-zinc-500">{release.dmgSizeLabel}</span>
              </div>
              <p className="text-xs leading-relaxed text-zinc-400">
                Open the disk image and drag Walrus to Applications. Requires{' '}
                <code className="text-zinc-300">git</code>,{' '}
                <code className="text-zinc-300">tmux</code>, and{' '}
                <code className="text-zinc-300">Node.js 22+</code>.
              </p>
            </div>
            <div className="flex w-full shrink-0 flex-col gap-2 sm:w-auto sm:flex-row">
              <a
                href={WALRUS_LINKS.dmg}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
              >
                <Download className="h-3.5 w-3.5" />
                Download .dmg
              </a>
              <a
                href={WALRUS_LINKS.zip}
                className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-xs font-medium text-zinc-300 transition hover:border-white/20 hover:text-white"
              >
                .zip
              </a>
            </div>
          </div>
        )}

        {tab === 'source' && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 rounded-xl border border-white/[0.09] bg-[#08080a] px-3.5 py-3">
              <span className="select-none font-mono text-xs text-zinc-500">$</span>
              <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap text-left text-[13px] text-zinc-100">
                {SOURCE_BUILD_COMMAND}
              </code>
              <button
                type="button"
                onClick={() => handleCopy(SOURCE_BUILD_COMMAND, 'source')}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.06] px-2.5 py-1.5 text-xs font-medium text-zinc-100 transition hover:border-white/20 hover:bg-white/[0.11]"
                aria-label="Copy source build command"
              >
                {copiedKey === 'source' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-zinc-300" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <p className="text-left text-xs leading-relaxed text-zinc-400">
              Builds a release <code className="text-zinc-300">Walrus.app</code> into{' '}
              <code className="text-zinc-300">/Applications</code>. Requires Xcode Command Line
              Tools (no full Xcode install needed).
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
