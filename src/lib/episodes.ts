import { getCollection, type CollectionEntry } from 'astro:content';

export type Episode = CollectionEntry<'episodes'>;

/** Episódios em ordem de número. */
export async function getEpisodes(): Promise<Episode[]> {
  return (await getCollection('episodes')).sort((a, b) => a.data.number - b.data.number);
}

export const episodeHref = (ep: Episode) => `/podcast/${ep.id}/`;

/** Extrai o ID do vídeo de um link do YouTube (watch, youtu.be ou embed). */
export function youtubeId(url: string): string | undefined {
  const u = new URL(url);
  if (u.hostname === 'youtu.be') return u.pathname.slice(1) || undefined;
  if (u.searchParams.get('v')) return u.searchParams.get('v') ?? undefined;
  const m = u.pathname.match(/\/(?:embed|shorts|live)\/([\w-]{6,})/);
  return m?.[1];
}

export const pad2 = (n: number) => String(n).padStart(2, '0');

/** 3460 -> "57:40", 4090 -> "1:08:10" */
export function formatTimestamp(total: number): string {
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return h > 0 ? `${h}:${pad2(m)}:${pad2(s)}` : `${pad2(m)}:${pad2(s)}`;
}

/** 3460 -> "58 min" */
export const formatMinutes = (total: number) => `${Math.round(total / 60)} min`;

/** 3460 -> "PT57M40S" (ISO 8601, usado no JSON-LD) */
export function isoDuration(total: number): string {
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return `PT${h ? `${h}H` : ''}${m ? `${m}M` : ''}${s ? `${s}S` : ''}`;
}
