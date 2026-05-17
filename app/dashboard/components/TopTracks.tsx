'use client';

import { useQuery } from '@tanstack/react-query';

interface Track {
  id: string;
  name: string;
  album: {
    name: string;
    images: { url: string }[];
  };
  artists: { name: string; external_urls: { spotify: string } }[];
  external_urls: { spotify: string };
}

interface Props {
  timeRange: 'short_term' | 'medium_term' | 'long_term';
}

async function fetchTopTracks(timeRange: string) {
  const res = await fetch(`/api/spotify/top/tracks?time_range=${timeRange}`, { credentials: 'include' });
  if (!res.ok) throw new Error('Failed to fetch');
  return res.json();
}

export default function TopTracks({ timeRange }: Props) {
  const { data, isLoading } = useQuery({
    queryKey: ['top-tracks', timeRange],
    queryFn: () => fetchTopTracks(timeRange),
  });

  const tracks: Track[] = data?.items || [];

  if (isLoading) {
    return (
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Top Tracks</h3>
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center space-x-3 animate-pulse">
              <div className="w-10 h-10 rounded bg-muted" />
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
      <h3 className="text-lg font-semibold mb-4">Top Tracks</h3>
      <div className="space-y-3">
        {tracks.slice(0, 10).map((track, i) => (
          <a
            key={track.id}
            href={track.external_urls?.spotify}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-3 p-2 rounded-lg hover:bg-secondary transition-colors group"
          >
            <span className="text-muted-foreground w-5 text-center text-sm font-medium">
              {i + 1}
            </span>
            <img
              src={track.album?.images?.[0]?.url || 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="%23262626"/></svg>'}
              alt={track.name}
              className="w-10 h-10 rounded object-cover"
            />
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate group-hover:text-primary transition-colors">
                {track.name}
              </p>
              <p className="text-sm text-muted-foreground truncate">
                {track.artists?.map(a => a.name).join(', ')}
              </p>
            </div>
          </a>
        ))}
        {tracks.length === 0 && (
          <p className="text-muted-foreground text-sm">No data available. Connect with Spotify to see your top tracks.</p>
        )}
      </div>
    </div>
  );
}
