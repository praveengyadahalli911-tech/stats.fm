import { cookies } from 'next/headers';
import { getSpotifyHeaders } from '../../../../../lib/spotify';

export async function GET(request: Request) {
  const token = cookies().get('access_token')?.value;
  if (!token) return new Response(JSON.stringify({ items: [] }), { status: 401 });

  const url = new URL(request.url);
  const timeRange = url.searchParams.get('time_range') || 'short_term';

  const res = await fetch(
    `https://api.spotify.com/v1/me/top/artists?time_range=${timeRange}&limit=50`,
    { headers: getSpotifyHeaders(token) }
  );

  const data = await res.json();
  return new Response(JSON.stringify(data), {
    status: res.status,
    headers: { 'Content-Type': 'application/json' },
  });
}
