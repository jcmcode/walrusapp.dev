import { useEffect, useState } from 'react';

export const WALRUS_LINKS = {
  repo: 'https://github.com/jcmcode/walrus',
  releases: 'https://github.com/jcmcode/walrus/releases',
  issues: 'https://github.com/jcmcode/walrus/issues',
  dmg: 'https://github.com/jcmcode/walrus/releases/latest/download/Walrus.dmg',
  zip: 'https://github.com/jcmcode/walrus/releases/latest/download/Walrus.zip',
  installerSource: 'https://github.com/jcmcode/walrus/blob/main/scripts/install.sh',
  installScript: 'https://raw.githubusercontent.com/jcmcode/walrus/main/scripts/install.sh',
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
