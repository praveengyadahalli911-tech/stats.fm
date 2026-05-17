'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';

interface Artist {
  id: string;
  name: string;
  images: { url: string }[];
}

interface Track {
  id: string;
  name: string;
  album: { images: { url: string }[] };
  artists: { name: string }[];
}

async function fetchTopArtists(timeRange: string) {
  const res = await fetch(`/api/spotify/top/artists?time_range=${timeRange}`, { credentials: 'include' });
  if (!res.ok) throw new Error('Failed');
  return res.json();
}

async function fetchTopTracks(timeRange: string) {
  const res = await fetch(`/api/spotify/top/tracks?time_range=${timeRange}`, { credentials: 'include' });
  if (!res.ok) throw new Error('Failed');
  return res.json();
}

interface Props {
  timeRange: 'short_term' | 'medium_term' | 'long_term';
}

export default function PersonalityCard({ timeRange }: Props) {
  const [downloading, setDownloading] = useState(false);

  const { data: artistsData } = useQuery({
    queryKey: ['top-artists', timeRange],
    queryFn: () => fetchTopArtists(timeRange),
  });

  const { data: tracksData } = useQuery({
    queryKey: ['top-tracks', timeRange],
    queryFn: () => fetchTopTracks(timeRange),
  });

  const topArtist: Artist = artistsData?.items?.[0];
  const topTrack: Track = tracksData?.items?.[0];

  const handleDownload = async () => {
    setDownloading(true);
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 1200;
      canvas.height = 630;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const gradient = ctx.createLinearGradient(0, 0, 1200, 630);
      gradient.addColorStop(0, '#0a0a0a');
      gradient.addColorStop(1, '#1e3a2f');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 1200, 630);

      ctx.fillStyle = '#1DB954';
      ctx.globalAlpha = 0.2;
      ctx.beginPath();
      ctx.arc(120, 120, 80, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 0.4;
      ctx.beginPath();
      ctx.arc(120, 120, 60, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;

      ctx.fillStyle = '#fafafa';
      ctx.font = 'bold 48px system-ui, sans-serif';
      ctx.fillText(topArtist?.name || 'Listener', 240, 100);

      ctx.fillStyle = '#a1a1aa';
      ctx.font = '24px system-ui, sans-serif';
      ctx.fillText('Stats.fm Listening Card', 240, 150);

      if (topArtist) {
        ctx.fillStyle = '#1DB954';
        ctx.font = '20px system-ui, sans-serif';
        ctx.fillText(`Top Artist: ${topArtist.name}`, 240, 220);
      }

      if (topTrack) {
        ctx.fillStyle = '#1DB954';
        ctx.font = '20px system-ui, sans-serif';
        ctx.fillText(`Top Track: ${topTrack.name}`, 240, 260);
      }

      ctx.fillStyle = '#262626';
      ctx.font = '16px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('stats.fm', 600, 580);

      canvas.toBlob((blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'stats-fm-card.png';
        a.click();
        URL.revokeObjectURL(url);
      });
    } catch {
      console.error('Failed to generate card');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4">Personality Card</h3>
      <div className="bg-gradient-to-br from-primary/20 via-background to-accent rounded-lg p-6 border border-border">
        <div className="flex items-center space-x-4 mb-4">
          {topArtist?.images?.[0]?.url && (
            <img
              src={topArtist.images[0].url}
              alt={topArtist.name}
              className="w-16 h-16 rounded-full object-cover border-2 border-primary"
            />
          )}
          <div>
            <p className="text-sm text-muted-foreground">Top Artist</p>
            <p className="text-xl font-bold">{topArtist?.name || 'Connect to see'}</p>
          </div>
        </div>
        {topTrack && (
          <div className="mb-4">
            <p className="text-sm text-muted-foreground">Top Track</p>
            <p className="font-medium">{topTrack.name}</p>
            <p className="text-sm text-muted-foreground">{topTrack.artists?.map(a => a.name).join(', ')}</p>
          </div>
        )}
        <button
          onClick={handleDownload}
          disabled={downloading || !topArtist}
          className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {downloading ? 'Generating...' : 'Download Card'}
        </button>
      </div>
    </div>
  );
}
