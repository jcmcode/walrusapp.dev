import { useState } from 'react';
import {
  FolderGit2,
  GitBranch,
  MessageSquare,
  TerminalSquare,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

type PaneView = 'chat' | 'tui';

export function AppPreview() {
  const [paneView, setPaneView] = useState<PaneView>('chat');
  const [showTerminal, setShowTerminal] = useState(true);

  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0e0e11] shadow-[0_32px_100px_-36px_rgba(0,0,0,0.95)]">
        {/* macOS Window Chrome */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#141418] px-4 py-2.5">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            </div>
            <div className="flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-xs text-zinc-200">
              <FolderGit2 className="h-3.5 w-3.5 text-zinc-400" />
              <span className="font-medium">walrus</span>
            </div>
            <span className="hidden items-center gap-1.5 rounded-md bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-400 sm:inline-flex">
              <GitBranch className="h-3 w-3" />
              wt/acp-reconnect
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Interactive Chat | Terminal UI Switch */}
            <div
              className="inline-flex items-center rounded-lg border border-white/[0.08] bg-black/40 p-0.5 text-[11px]"
              role="group"
              aria-label="Workspace view"
            >
              <button
                type="button"
                aria-pressed={paneView === 'chat'}
                onClick={() => setPaneView('chat')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium transition ${
                  paneView === 'chat'
                    ? 'bg-white/12 text-white'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <MessageSquare className="h-3 w-3" />
                Chat
              </button>
              <button
                type="button"
                aria-pressed={paneView === 'tui'}
                onClick={() => setPaneView('tui')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium transition ${
                  paneView === 'tui'
                    ? 'bg-white/12 text-white'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <TerminalSquare className="h-3 w-3" />
                Terminal UI
              </button>
            </div>

            <button
              type="button"
              aria-expanded={showTerminal}
              aria-controls="preview-terminal-drawer"
              aria-label="Toggle embedded terminal drawer"
              onClick={() => setShowTerminal((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 font-mono text-[11px] transition ${
                showTerminal
                  ? 'border-white/15 bg-white/[0.07] text-zinc-200'
                  : 'border-white/[0.07] text-zinc-400 hover:text-zinc-300'
              }`}
              title="Toggle embedded terminal drawer"
            >
              Drawer
            </button>
          </div>
        </div>

        {/* Window Body */}
        <div className="grid min-h-[380px] grid-cols-1 md:grid-cols-[230px_1fr]">
          {/* Sidebar */}
          <div className="hidden flex-col justify-between border-r border-white/[0.08] bg-[#111114] p-3 md:flex">
            <div className="space-y-4">
              <div>
                <div className="mb-1.5 flex items-center justify-between px-2 text-[10px] font-medium uppercase tracking-wider text-zinc-400">
                  <span>Threads</span>
                  <span className="font-mono">3</span>
                </div>
                <ul className="space-y-1 text-left text-xs">
                  <li className="flex items-center justify-between rounded-lg bg-white/[0.08] px-2.5 py-2 text-zinc-100">
                    <div className="min-w-0">
                      <p className="truncate font-medium">Reconnect ACP helper</p>
                      <p className="mt-0.5 font-mono text-[10px] text-zinc-400">
                        Claude · worktree
                      </p>
                    </div>
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  </li>
                  <li className="flex items-center justify-between rounded-lg px-2.5 py-2 text-zinc-400">
                    <div className="min-w-0">
                      <p className="truncate text-zinc-300">Audit diff staging edge cases</p>
                      <p className="mt-0.5 font-mono text-[10px] text-zinc-400">Codex · main</p>
                    </div>
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                  </li>
                  <li className="flex items-center justify-between rounded-lg px-2.5 py-2 text-zinc-400">
                    <div className="min-w-0">
                      <p className="truncate text-zinc-300">Review Sparkle appcast</p>
                      <p className="mt-0.5 font-mono text-[10px] text-zinc-400">
                        Antigravity · main
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            {/* Sidebar Usage Meters */}
            <div className="space-y-2.5 border-t border-white/[0.07] pt-3 text-left">
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px] text-zinc-400">
                  <span>Claude</span>
                  <span className="font-mono text-zinc-400">34%</span>
                </div>
                <div className="h-1 overflow-hidden rounded-full bg-white/[0.07]">
                  <div className="h-full w-[34%] rounded-full bg-zinc-300" />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px] text-zinc-400">
                  <span>Codex</span>
                  <span className="font-mono text-zinc-400">18%</span>
                </div>
                <div className="h-1 overflow-hidden rounded-full bg-white/[0.07]">
                  <div className="h-full w-[18%] rounded-full bg-zinc-400" />
                </div>
              </div>
            </div>
          </div>

          {/* Main Workspace Pane */}
          <div className="flex min-w-0 flex-col justify-between bg-[#0c0c0f]">
            {paneView === 'chat' ? (
              <div className="space-y-4 p-5 text-left text-sm">
                {/* User message */}
                <div className="flex justify-end">
                  <div className="max-w-lg rounded-2xl border border-white/[0.09] bg-white/[0.05] px-4 py-2.5 text-xs leading-relaxed text-zinc-100 sm:text-[13px]">
                    Keep active agent sessions attached across Sparkle updates and reconnect cleanly
                    on relaunch.
                  </div>
                </div>

                {/* Agent response */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <Sparkles className="h-3.5 w-3.5 text-zinc-300" />
                    <span className="font-medium text-zinc-200">Claude</span>
                    <span className="rounded bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
                      ACP · High
                    </span>
                  </div>

                  {/* Tool call pill */}
                  <div className="inline-flex max-w-full items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.025] px-3 py-1.5 font-mono text-[11px] text-zinc-300">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <span className="min-w-0 break-all">Edited Sources/Walrus/SessionSupervisor.swift</span>
                    <span className="shrink-0 text-emerald-400">+28</span>
                    <span className="shrink-0 text-rose-400">-6</span>
                  </div>

                  {/* Inline diff snippet */}
                  <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#08080a] font-mono text-[11.5px] leading-relaxed">
                    <div className="flex flex-wrap items-center justify-between gap-x-2 border-b border-white/[0.06] bg-white/[0.02] px-3 py-1.5 text-[11px] text-zinc-400">
                      <span>SessionSupervisor.swift</span>
                      <span>PR #42 · checks passing</span>
                    </div>
                    <div className="space-y-0.5 p-3 text-zinc-400">
                      <div className="px-1.5 text-zinc-400">
                        &nbsp; func reconnectPersistedSessions() async {'{'}
                      </div>
                      <div className="rounded bg-rose-500/10 px-1.5 text-rose-300/90">
                        - &nbsp;&nbsp;terminateOrphanedHelpers()
                      </div>
                      <div className="rounded bg-emerald-500/10 px-1.5 text-emerald-300/90">
                        + &nbsp;&nbsp;for socket in discoverLiveSockets() {'{'}
                      </div>
                      <div className="rounded bg-emerald-500/10 px-1.5 text-emerald-300/90">
                        + &nbsp;&nbsp;&nbsp;&nbsp;try? await attach(socket, replayBufferedEvents: true)
                      </div>
                      <div className="rounded bg-emerald-500/10 px-1.5 text-emerald-300/90">
                        + &nbsp;&nbsp;{'}'}
                      </div>
                      <div className="px-1.5 text-zinc-400">&nbsp; {'}'}</div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex-1 bg-[#09090b] p-5 text-left font-mono text-xs leading-relaxed text-zinc-300">
                <div className="mb-3 flex items-center justify-between border-b border-white/[0.06] pb-2 text-[11px] text-zinc-400">
                  <span>tmux:walrus · libghostty · claude --resume 8f2a9c</span>
                  <span className="text-emerald-400">attached</span>
                </div>
                <p className="text-zinc-400">
                  Claude Code · conversation resumed
                </p>
                <p className="mt-2 text-zinc-200">
                  &gt; Keep active agent sessions attached across Sparkle updates...
                </p>
                <p className="mt-2 text-emerald-300">
                  ✓ Updated SessionSupervisor.swift and verified 48/48 tests in walrus-tests.
                </p>
                <p className="mt-3 text-zinc-400">
                  In Walrus, press{' '}
                  <span className="rounded border border-white/15 px-1 text-zinc-200">⇧⌘T</span>{' '}
                  to switch back to Chat.
                </p>
                <p className="mt-4 text-zinc-400">
                  ❯ <span className="inline-block h-3.5 w-1.5 motion-safe:animate-pulse bg-zinc-200 align-middle" />
                </p>
              </div>
            )}

            {/* Embedded Terminal Drawer (⌘J) */}
            <div
              id="preview-terminal-drawer"
              hidden={!showTerminal}
              className="border-t border-white/[0.08] bg-[#08080a] px-4 py-2.5 text-left font-mono text-[11.5px]"
            >
              <div className="mb-1 flex flex-wrap items-center justify-between gap-x-2 text-[10px] text-zinc-400">
                <span>TERMINAL · libghostty (tmux socket: walrus)</span>
                <span>In-app shortcut: ⌘J</span>
              </div>
              <div className="flex flex-wrap items-center gap-x-2 text-zinc-300">
                <span className="text-zinc-400">~/Projects/walrus</span>
                <span className="text-zinc-400">swift run walrus-tests</span>
                <span className="text-emerald-400">✓ 48 tests passed in 0.42s</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-3 text-center text-xs text-zinc-400">
        Switch between Chat and Terminal UI to see the same conversation, tmux session, and git
        worktree in both views.
      </p>
    </div>
  );
}
