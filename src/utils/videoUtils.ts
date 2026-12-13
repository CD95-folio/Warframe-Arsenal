/**
 * Estrae l'ID di un video YouTube da URL standard (watch?v=), youtu.be, shorts o embed.
 */
export function extractYouTubeVideoId(rawUrl?: string): string | null {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  try {
    const normalized = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const parsed = new URL(normalized);
    const host = parsed.hostname.toLowerCase().replace(/^www\./, '');

    if (host === 'youtu.be') {
      const id = parsed.pathname.split('/').filter(Boolean)[0];
      return id && /^[A-Za-z0-9_-]{6,20}$/.test(id) ? id : null;
    }

    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'music.youtube.com') {
      const vParam = parsed.searchParams.get('v');
      if (vParam && /^[A-Za-z0-9_-]{6,20}$/.test(vParam)) {
        return vParam;
      }
      const parts = parsed.pathname.split('/').filter(Boolean);
      if ((parts[0] === 'shorts' || parts[0] === 'embed' || parts[0] === 'live') && parts[1]) {
        return /^[A-Za-z0-9_-]{6,20}$/.test(parts[1]) ? parts[1] : null;
      }
    }
  } catch {
    // fallback regex below
  }

  const match = trimmed.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{6,20})/i);
  return match ? match[1] : null;
}

export function isYouTubeUrl(rawUrl?: string): boolean {
  if (!rawUrl) return false;
  return /youtube\.com|youtu\.be/i.test(rawUrl);
}

/**
 * Restituisce l'URL della miniatura YouTube solo per veri ID YouTube validi
 * (evita richieste a vuoto su link segnaposto come watch?v=example-...).
 */
export function getYouTubeThumbnailUrl(
  rawUrl?: string,
  quality: 'mqdefault' | 'hqdefault' = 'hqdefault'
): string | null {
  const videoId = extractYouTubeVideoId(rawUrl);
  if (!videoId || videoId.length !== 11) return null;
  return `https://i.ytimg.com/vi/${videoId}/${quality}.jpg`;
}

export function formatVideoDisplayUrl(rawUrl: string): string {
  return rawUrl.trim().replace(/^https?:\/\/(www\.)?/i, '');
}
