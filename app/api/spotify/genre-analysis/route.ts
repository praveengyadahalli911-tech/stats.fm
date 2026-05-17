import { cookies } from 'next/headers';
import { getSpotifyHeaders } from '../../../../lib/spotify';
import { chunkArray } from '../../../../utils/auth';

async function getGenreStats(artistIds: string[], token: string) {
  const genres: Record<string, number> = {};

  const chunks = chunkArray(artistIds, 50);
  for (const ids of chunks) {
    const res = await fetch(
      `https://api.spotify.com/v1/artists?ids=${ids.join(',')}`,
      { headers: getSpotifyHeaders(token) }
    );
    const data = await res.json();
    if (data.artists) {
      data.artists.forEach((a: any) => {
        if (a.genres) {
          a.genres.forEach((g: string) => {
            genres[g] = (genres[g] ?? 0) + 1;
          });
        }
      });
    }
  }

  const total = Object.values(genres).reduce((t, n) => t + n, 0);
  if (total === 0) return [];

  return Object.entries(genres)
    .map(([genre, count]) => ({ genre, pct: (count / total) * 100 }))
    .sort((a, b) => b.pct - a.pct)
    .slice(0, 15);
}

export async function GET(request: Request) {
  const token = cookies().get('access_token')?.value;
  if (!token) return new Response(JSON.stringify({ genres: [] }), { status: 401 });

  const url = new URL(request.url);
  const timeRange = url.searchParams.get('time_range') || 'short_term';

  const res = await fetch(
    `https://api.spotify.com/v1/me/top/artists?time_range=${timeRange}&limit=50`,
    { headers: getSpotifyHeaders(token) }
  );

  const data = await res.json();
  const artistIds = (data.items || []).map((a: any) => a.id);

  const genres = await getGenreStats(artistIds, token);

  return new Response(JSON.stringify({ genres }), {
    headers: { 'Content-Type': 'application/json' },
  });
}
