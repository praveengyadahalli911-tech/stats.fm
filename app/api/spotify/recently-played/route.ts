import { cookies } from 'next/headers';
import { getSpotifyHeaders } from '../../../../lib/spotify';

export async function GET() {
  const token = cookies().get('access_token')?.value;
  if (!token) return new Response(JSON.stringify({ items: [] }), { status: 401 });

  const res = await fetch(
    'https://api.spotify.com/v1/me/player/recently-played?limit=50',
    { headers: getSpotifyHeaders(token) }
  );

  const data = await res.json();
  return new Response(JSON.stringify(data), {
    status: res.status,
    headers: { 'Content-Type': 'application/json' },
  });
}
