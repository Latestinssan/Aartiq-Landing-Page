import { NextRequest, NextResponse } from 'next/server';
import { getReleaseDownloadLinks, isGitHubRelease } from '@/lib/github-release';

const REPO = 'Latestinssan/Aartiq';

type Platform = 'android' | 'windows' | 'macos' | 'macos-arm64' | 'macos-intel' | 'linux' | 'ios';

function pickAsset(assets: Array<{ name: string; browser_download_url: string }>, platform: Platform): string | null {
  const name = (a: { name: string }) => a.name.toLowerCase();
  const find = (fn: (a: { name: string; browser_download_url: string }) => boolean) => assets.find(fn)?.browser_download_url ?? null;

  switch (platform) {
    case 'android':
      return find((a) => name(a).endsWith('.apk'));
    case 'windows':
      return find((a) => name(a).endsWith('.exe') && /(setup|installer|nsis)/.test(name(a)))
        || find((a) => name(a).endsWith('.msix'));
    case 'macos-arm64':
      return find((a) => name(a).endsWith('.dmg') && /(arm64|aarch64)/.test(name(a)));
    case 'macos-intel':
      return find((a) => name(a).endsWith('.dmg') && /(x64|intel|x86)/.test(name(a)))
        || find((a) => name(a).endsWith('.dmg') && !/(arm64|aarch64)/.test(name(a)));
    case 'macos':
      return find((a) => name(a).endsWith('.dmg') && /(arm64|aarch64)/.test(name(a)))
        || find((a) => name(a).endsWith('.dmg'));
    case 'linux':
      return find((a) => name(a).endsWith('.appimage'));
    case 'ios':
      return find((a) => name(a).endsWith('.ipa'));
    default:
      return null;
  }
}

export async function GET(_req: NextRequest, ctx: { params: Promise<{ platform: string }> }) {
  const { platform: raw } = await ctx.params;
  const platform = raw.toLowerCase() as Platform;
  const allowed: Platform[] = ['android', 'windows', 'macos', 'macos-arm64', 'macos-intel', 'linux', 'ios'];
  if (!allowed.includes(platform)) {
    return NextResponse.redirect('https://aartiq.ponsrischool.in/downloads', 302);
  }

  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
      headers: { Accept: 'application/vnd.github+json' },
      next: { revalidate: 300 },
    });
    if (res.ok) {
      const release = await res.json();
      if (isGitHubRelease(release)) {
        const url = pickAsset(release.assets, platform);
        if (url) return NextResponse.redirect(url, 302);
      }
    }
  } catch {}

  return NextResponse.redirect('https://github.com/Latestinssan/Aartiq/releases/latest', 302);
}
