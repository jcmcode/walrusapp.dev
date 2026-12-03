import { useEffect, useRef, useState } from 'react';
import { ChevronRight, Expand, Pause, Play } from 'lucide-react';
import reel from '../lib/theme-reel.json';
import film from '../assets/walrus-themes.mp4';

const captures = import.meta.glob<string>('../assets/themes/*.webp', {
  eager: true, query: '?url', import: 'default',
});
const screenshot = (id: string) => captures[`../assets/themes/${id}.webp`];
const reducedMotion = '(prefers-reduced-motion: reduce)';

export function ThemeReel() {
  const video = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(() => window.matchMedia(reducedMotion).matches);
  const [visible, setVisible] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [index, setIndex] = useState(0);
  const [showStill, setShowStill] = useState(false);
  const theme = reel.themes[index];

  useEffect(() => {
    const player = video.current;
    if (!player) return;
    const preference = window.matchMedia(reducedMotion);
    const respectMotion = () => { if (preference.matches) setPaused(true); };
    let onScreen = false;
    const checkVisibility = () => setVisible(onScreen && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      checkVisibility();
    });
    observer.observe(player);
    document.addEventListener('visibilitychange', checkVisibility);
    preference.addEventListener('change', respectMotion);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', checkVisibility);
      preference.removeEventListener('change', respectMotion);
    };
  }, []);

  useEffect(() => {
    const player = video.current;
    if (!player) return;
    if (paused || !visible || unavailable) {
      player.pause();
      return;
    }
    let cancelled = false;
    void player.play().catch(() => { if (!cancelled) setPaused(true); });
    return () => { cancelled = true; };
  }, [paused, visible, unavailable]);

  function togglePlayback() {
    if (paused && showStill && video.current) {
      video.current.currentTime = index * reel.secondsPerTheme;
      setShowStill(false);
    }
    setPaused(!paused);
  }

  function nextTheme() {
    setPaused(true);
    setShowStill(true);
    setIndex((previous) => (previous + 1) % reel.themes.length);
  }

  return (
    <figure id="workspace" className="theme-reel">
      <div className="reel-stage">
        <div className="reel-window">
          <video ref={video} src={film} poster={screenshot(reel.themes[0].id)}
            width={1664} height={992} muted playsInline loop preload="none"
            aria-label="One Walrus project with five coding agents, shown in nine app themes"
            onTimeUpdate={(event) => {
              if (!showStill && !unavailable) {
                // The label changes halfway through the one-second wipe.
                const time = event.currentTarget.currentTime + 0.5;
                setIndex(Math.floor(time / reel.secondsPerTheme) % reel.themes.length);
              }
            }}
            onError={() => { setUnavailable(true); setPaused(true); }} />
          {(showStill || unavailable) && <img src={screenshot(theme.id)} width={2080} height={1240}
            alt={`The tidepool project in the ${theme.name} theme`} />}
        </div>
      </div>
      <figcaption className="reel-toolbar">
        <span className="reel-caption">App theme <strong>{theme.name}</strong></span>
        <div className="reel-controls">
          {!unavailable && <button type="button" onClick={togglePlayback}
            aria-label={paused ? 'Play theme animation' : 'Pause theme animation'}>
            {paused ? <Play size={14} /> : <Pause size={14} />}
            {paused ? 'Play' : 'Pause'}
          </button>}
          <button type="button" onClick={nextTheme} aria-label="Show next theme" title="Next theme">
            <ChevronRight size={18} />
          </button>
          <a href={screenshot(theme.id)} target="_blank" rel="noreferrer"
            aria-label="Open the current theme screenshot at full size" title="Full-size screenshot">
            <Expand size={15} />
          </a>
        </div>
      </figcaption>
    </figure>
  );
}
