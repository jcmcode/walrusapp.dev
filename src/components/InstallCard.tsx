import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { Check, Copy, Download, Terminal, Wrench } from 'lucide-react';
import { BASE_CURL_COMMAND, SOURCE_BUILD_COMMAND, WALRUS_LINKS, type ReleaseInfo } from '../lib/walrus';

const TABS = [
  { id: 'curl', label: 'Terminal', Icon: Terminal },
  { id: 'dmg', label: 'Disk Image', Icon: Download },
  { id: 'source', label: 'From Source', Icon: Wrench },
] as const;

const FLAGS = [
  {
    value: 'default',
    label: 'Full setup',
    hint: 'Install Walrus and any missing prerequisites.',
  },
  {
    value: '--check',
    label: '--check',
    hint: 'Preview what the installer would change.',
  },
  {
    value: '--skip-deps',
    label: '--skip-deps',
    hint: 'Install Walrus and skip Homebrew dependencies.',
  },
] as const;

const primaryButton = 'inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-3.5 py-2.5 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200';

function copyWithSelection(command: string) {
  const previousFocus = document.activeElement;
  const textarea = document.createElement('textarea');
  textarea.value = command;
  textarea.style.cssText = 'position:fixed;top:0;opacity:0';
  document.body.appendChild(textarea);
  try {
    textarea.select();
    return document.execCommand('copy');
  } finally {
    textarea.remove();
    if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true });
  }
}

function CommandRow({ command }: { command: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const attempt = useRef(0);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => {
    attempt.current++;
    window.clearTimeout(timer.current);
  }, []);

  async function copyCommand() {
    const current = ++attempt.current;
    window.clearTimeout(timer.current);
    let success = true;
    try {
      await navigator.clipboard.writeText(command);
    } catch {
      if (current !== attempt.current) return;
      try {
        success = copyWithSelection(command);
      } catch {
        success = false;
      }
    }
    if (current !== attempt.current) return;
    setStatus(success ? 'copied' : 'failed');
    if (success) timer.current = window.setTimeout(() => setStatus('idle'), 2000);
  }

  return (
    <div>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="flex min-w-0 flex-1 items-baseline gap-2 rounded-xl border border-white/10 bg-[#08080a] px-3.5 py-3">
          <span aria-hidden="true" className="select-none font-mono text-xs text-zinc-400">$</span>
          <code className="min-w-0 whitespace-pre-wrap break-all text-[13px] text-zinc-100">{command}</code>
        </div>
        <button type="button" onClick={copyCommand} className={primaryButton}>
          {status === 'copied' ? <Check size={14} /> : <Copy size={14} />}
          {status === 'copied' ? 'Copied' : 'Copy command'}
        </button>
      </div>
      <p role="status" aria-live="polite" className={status === 'failed' ? 'mt-2 text-xs text-amber-200' : 'sr-only'}>
        {status === 'failed' ? 'Copy failed. Select the command and copy it manually.' : status === 'copied' ? 'Command copied to clipboard.' : ''}
      </p>
    </div>
  );
}

export function InstallCard({ release }: { release: ReleaseInfo }) {
  const [tab, setTab] = useState<typeof TABS[number]['id']>('curl');
  const [flag, setFlag] = useState<typeof FLAGS[number]['value']>('default');
  const id = useId();
  const tabButtons = useRef<(HTMLButtonElement | null)[]>([]);
  const curlCommand = flag === 'default' ? BASE_CURL_COMMAND : `${BASE_CURL_COMMAND} -s -- ${flag}`;

  function navigateTabs(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    switch (event.key) {
      case 'ArrowRight': next = (index + 1) % TABS.length; break;
      case 'ArrowLeft': next = (index + TABS.length - 1) % TABS.length; break;
      case 'Home': next = 0; break;
      case 'End': next = TABS.length - 1; break;
      default: return;
    }
    event.preventDefault();
    setTab(TABS[next].id);
    tabButtons.current[next]?.focus();
  }

  return (
    <div className="surface-card min-w-0 rounded-xl text-left">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] px-2 py-2.5 sm:px-4">
        <div role="tablist" aria-label="Installation methods" className="inline-flex items-center gap-1 rounded-lg bg-black/40 p-1 ring-1 ring-white/[0.07]">
          {TABS.map(({ id: method, label, Icon }, index) => (
            <button key={method} type="button" role="tab" id={`${id}-tab-${method}`}
              aria-selected={tab === method} aria-controls={`${id}-panel-${method}`}
              tabIndex={tab === method ? 0 : -1}
              ref={(button) => { tabButtons.current[index] = button; }}
              onClick={() => setTab(method)} onKeyDown={(event) => navigateTabs(event, index)}
              className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1.5 text-xs font-medium transition sm:px-3 ${tab === method ? 'border-white/15 bg-white/[0.12] text-white' : 'border-transparent text-zinc-400 hover:text-zinc-200'}`}>
              <Icon className="hidden h-3.5 w-3.5 sm:block" />{label}
            </button>
          ))}
        </div>
        <a href={release.releaseUrl} className="px-1 text-xs text-zinc-400 hover:text-white">{release.versionLabel}</a>
      </div>

      {TABS.map(({ id: method }) => (
        <div key={method} id={`${id}-panel-${method}`} role="tabpanel" aria-labelledby={`${id}-tab-${method}`}
          hidden={tab !== method} tabIndex={0} className="space-y-3.5 rounded-b-2xl p-4 text-xs leading-relaxed text-zinc-400 sm:p-5">
          {tab === method && method === 'curl' && (
            <>
              <CommandRow key={flag} command={curlCommand} />
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <details>
                  <summary className="cursor-pointer hover:text-white">Installer options</summary>
                  <div role="group" aria-label="Installer flags" className="mt-2 flex flex-wrap gap-1.5">
                    {FLAGS.map((option) => (
                      <button key={option.value} type="button" onClick={() => setFlag(option.value)}
                        aria-pressed={flag === option.value}
                        className="rounded-md border border-transparent bg-white/[0.03] px-2 py-1 font-mono text-xs hover:bg-white/[0.06] aria-pressed:border-white/20 aria-pressed:bg-white/10 aria-pressed:text-zinc-100">
                        {option.label}
                      </button>
                    ))}
                  </div>
                  <p className="mt-2">{FLAGS.find((option) => option.value === flag)?.hint}</p>
                </details>
                <a href={WALRUS_LINKS.installerSource} target="_blank" rel="noreferrer" className="hover:text-white hover:underline">
                  Read installer source
                </a>
              </div>
            </>
          )}
          {tab === method && method === 'dmg' && (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <a href={release.dmgUrl ?? release.releaseUrl} className={primaryButton}>
                    <Download size={14} /> {release.dmgUrl ? 'Download .dmg' : 'View release on GitHub'}
                    {release.dmgSizeLabel && ` · ${release.dmgSizeLabel}`}
                  </a>
                  <p>{release.dmgUrl ? 'Open the disk image and drag Walrus to Applications.' : 'No disk image in this release.'}</p>
                </div>
                <div className="space-y-1.5">
                  <a href={release.zipUrl ?? release.releaseUrl} className="inline-flex rounded-lg border border-white/15 px-3.5 py-2.5 font-medium text-zinc-200 hover:bg-white/[0.06]">
                    {release.zipUrl ? 'Download .zip' : 'View release on GitHub'}{release.zipSizeLabel && ` · ${release.zipSizeLabel}`}
                  </a>
                  <p>{release.zipUrl ? 'Unzip and move Walrus.app to Applications.' : 'No ZIP archive in this release.'}</p>
                </div>
              </div>
              <p>Requires git, tmux and Node.js 22+. If macOS blocks this beta, choose System Settings › Privacy &amp; Security › Open Anyway.</p>
            </>
          )}
          {tab === method && method === 'source' && (
            <>
              <CommandRow command={SOURCE_BUILD_COMMAND} />
              <p>Builds and installs /Applications/Walrus.app. Requires Xcode Command Line Tools.</p>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
