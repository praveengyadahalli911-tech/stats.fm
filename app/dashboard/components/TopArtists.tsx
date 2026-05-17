'use client';

import { useQuery } from '@tanstack/react-query';

interface Artist {
  id: string;
  name: string;
  images: { url: string }[];
  popularity: number;
  external_urls: { spotify: string };
}

interface Props {
  timeRange: 'short_term' | 'medium_term' | 'long_term';
}

async function fetchTopArtists(timeRange: string) {
  const res = await fetch(`/api/spotify/top/artists?time_range=${timeRange}`, { credentials: 'include' });
  if (!res.ok) throw new Error('Failed to fetch');
  return res.json();
}

export default function TopArtists({ timeRange }: Props) {
  const { data, isLoading } = useQuery({
    queryKey: ['top-artists', timeRange],
    queryFn: () => fetchTopArtists(timeRange),
  });

  const artists: Artist[] = data?.items || [];

  if (isLoading) {
    return (
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Top Artists</h3>
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center space-x-3 animate-pulse">
              <div className="w-10 h-10 rounded-full bg-muted" />
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-muted rounded w-3/4" />
                <div className="h-3 bg-muted rounded w-1/4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4">Top Artists</h3>
      <div className="space-y-3">
        {artists.slice(0, 10).map((artist, i) => (
          <a
            key={artist.id}
            href={artist.external_urls?.spotify}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-3 p-2 rounded-lg hover:bg-secondary transition-colors group"
          >
            <span className="text-muted-foreground w-5 text-center text-sm font-medium">
              {i + 1}
            </span>
            <img
              src={artist.images?.[0]?.url || 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="%23262626"/></svg>'}
              alt={artist.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate group-hover:text-primary transition-colors">
                {artist.name}
              </p>
              <p className="text-sm text-muted-foreground">
                Popularity: {artist.popularity}
              </p>
            </div>
          </a>
        ))}
        {artists.length === 0 && (
          <p className="text-muted-foreground text-sm">No data available. Connect with Spotify to see your top artists.</p>
        )}
      </div>
    </div>
  );
}
