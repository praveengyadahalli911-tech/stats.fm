export async function GET(request: Request) {
  const url = new URL(request.url);
  const name = url.searchParams.get('name') || 'Listener';
  const topArtist = url.searchParams.get('artist') || '';
  const topTrack = url.searchParams.get('track') || '';

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#0a0a0a"/>
          <stop offset="100%" style="stop-color:#1e3a2f"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="630" fill="url(#bg)"/>
      <circle cx="120" cy="120" r="80" fill="#1DB954" opacity="0.2"/>
      <circle cx="120" cy="120" r="60" fill="#1DB954" opacity="0.4"/>
      <text x="240" y="100" font-family="system-ui" font-size="48" font-weight="bold" fill="#fafafa">${name}</text>
      <text x="240" y="150" font-family="system-ui" font-size="24" fill="#a1a1aa">Stats.fm Listening Card</text>
      ${topArtist ? `<text x="240" y="220" font-family="system-ui" font-size="20" fill="#1DB954">Top Artist: ${topArtist}</text>` : ''}
      ${topTrack ? `<text x="240" y="260" font-family="system-ui" font-size="20" fill="#1DB954">Top Track: ${topTrack}</text>` : ''}
      <text x="600" y="580" font-family="system-ui" font-size="16" fill="#262626" text-anchor="middle">stats.fm</text>
    </svg>
  `;

  return new Response(svg, {
    headers: { 'Content-Type': 'image/svg+xml' },
  });
}
