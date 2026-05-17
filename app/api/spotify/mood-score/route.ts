import { cookies } from 'next/headers';
import { getSpotifyHeaders } from '../../../../lib/spotify';
import { chunkArray } from '../../../../utils/auth';

export async function GET(request: Request) {
  const token = cookies().get('access_token')?.value;
  if (!token) return new Response(JSON.stringify({}), { status: 401 });

  const url = new URL(request.url);
  const timeRange = url.searchParams.get('time_range') || 'short_term';

  const res = await fetch(
    `https://api.spotify.com/v1/me/top/tracks?time_range=${timeRange}&limit=50`,
    { headers: getSpotifyHeaders(token) }
  );

  const data = await res.json();
  const trackIds = (data.items || []).map((t: any) => t.id);

  let valence = 0.5;
  let energy = 0.5;
  let danceability = 0.5;

  if (trackIds.length > 0) {
    const chunks = chunkArray(trackIds, 100);
    const allFeatures: any[] = [];

    for (const ids of chunks) {
      const featRes = await fetch(
        `https://api.spotify.com/v1/audio-features?ids=${ids.join(',')}`,
        { headers: getSpotifyHeaders(token) }
      );
      const featData = await featRes.json();
      if (featData.audio_features) {
        allFeatures.push(...featData.audio_features.filter((f: any) => f !== null));
      }
    }

    if (allFeatures.length > 0) {
      valence = allFeatures.reduce((s, f) => s + (f.valence || 0), 0) / allFeatures.length;
      energy = allFeatures.reduce((s, f) => s + (f.energy || 0), 0) / allFeatures.length;
      danceability = allFeatures.reduce((s, f) => s + (f.danceability || 0), 0) / allFeatures.length;
    }
  }

  return new Response(JSON.stringify({ valence, energy, danceability }), {
    headers: { 'Content-Type': 'application/json' },
  });
}
