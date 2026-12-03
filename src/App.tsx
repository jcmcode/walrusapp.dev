import { BookOpen, Download, Github } from 'lucide-react';
import { FeatureGuide } from './components/FeatureGuide';
import { InstallCard } from './components/InstallCard';
import { ThemeReel } from './components/ThemeReel';
import { WalrusLogo } from './components/WalrusLogo';
import { WALRUS_LINKS, useLatestRelease } from './lib/walrus';

export default function App() {
  const release = useLatestRelease();
  return (
    <>
      <header className="site-width site-header">
        <a href="#" className="wordmark" aria-label="Walrus home">
          <WalrusLogo className="brand-icon" />Walrus
        </a>
        <nav aria-label="Main navigation">
          <a href="#features">Features</a>
          <a href="#install">Install</a>
          <a className="repo-link" href={WALRUS_LINKS.repo}><Github size={16} /> GitHub</a>
        </nav>
      </header>
      <main>
        <section className="site-width hero" aria-labelledby="hero-heading">
          <div className="hero-copy">
            <h1 id="hero-heading">All your agents<br /><em>in one place.</em></h1>
            <p>Work with your coding agents in one native Mac app. Walrus keeps their chats, terminals and changes with the project they belong to.</p>
            <div className="hero-actions">
              <a className="install-link" href="#install"><Download size={17} />Install beta for macOS</a>
              <a className="docs-link" href={WALRUS_LINKS.repo + '#readme'}><BookOpen size={16} />Read the docs</a>
            </div>
          </div>
          <ThemeReel />
        </section>
        <div className="site-width agent-line">
          <h2>Supported agents</h2>
          <ul>{['Claude Code', 'Codex', 'Cursor', 'Antigravity', 'Grok', 'Custom ACP agents'].map(name => <li key={name}>{name}</li>)}</ul>
        </div>
        <section id="features" className="site-width feature-section" aria-labelledby="features-heading">
          <h2 id="features-heading" className="section-title">Workspace tools</h2>
          <FeatureGuide />
        </section>
        <section id="install" aria-labelledby="install-heading" className="site-width split-section">
          <div>
            <h2 id="install-heading" className="section-title">Install Walrus</h2>
            <p className="section-intro">For Apple silicon Macs running macOS 14 or later. Sign in to at least one coding agent.</p>
          </div>
          <InstallCard release={release} />
        </section>
        <section id="project-notes" className="site-width split-section" aria-labelledby="notes-heading">
          <div>
            <h2 id="notes-heading" className="section-title">About the project</h2>
            <p className="section-intro">Walrus is an open-source Swift app released under the MIT license.</p>
            <div className="project-links">
              <a href={WALRUS_LINKS.repo}>Source code</a>
              <a href={WALRUS_LINKS.issues}>Issue tracker</a>
            </div>
          </div>
          <dl className="project-facts">
            <div><dt>Custom agents</dt><dd>Add an Agent Client Protocol (ACP) command in Settings to use another CLI.</dd></div>
            <div><dt>Terminals</dt><dd>Open a project shell with <kbd>⌘J</kbd>. Switch to the agent’s terminal UI with <kbd>⇧⌘T</kbd>.</dd></div>
            <div><dt>Session lifetime</dt><dd>Agents keep working when you close the window. Quitting stops chat agents after confirmation. Terminal UI sessions stay in tmux.</dd></div>
          </dl>
        </section>
      </main>
      <footer className="site-width footer">
        <span className="footer-brand"><WalrusLogo className="brand-icon" />Walrus</span>
        <a href={WALRUS_LINKS.repo + '/blob/main/LICENSE'}>MIT License</a>
        <a href={WALRUS_LINKS.releases}>Release notes</a>
        <a href={WALRUS_LINKS.repo + '#keys'}>Keyboard shortcuts</a>
      </footer>
    </>
  );
}
