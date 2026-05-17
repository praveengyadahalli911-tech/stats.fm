'use client';

import { useQuery } from '@tanstack/react-query';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface ListeningHour {
  hour: string;
  count: number;
}

interface PlayedTrack {
  played_at: string;
}

async function fetchRecentlyPlayed() {
  const res = await fetch('/api/spotify/recently-played', { credentials: 'include' });
  if (!res.ok) throw new Error('Failed to fetch');
  return res.json();
}

const HOUR_COLORS = [
  '#0a2e11', '#0e3d18', '#125422', '#158f3f', '#1a6b2e', '#1ed760',
  '#1DB954', '#1ed760', '#1a6b2e', '#158f3f', '#125422', '#0e3d18',
  '#0a2e11', '#0e3d18', '#125422', '#158f3f', '#1a6b2e', '#1ed760',
  '#1DB954', '#1ed760', '#1a6b2e', '#158f3f', '#125422', '#0e3d18',
];

export default function ListeningHeatmap() {
  const { data, isLoading } = useQuery({
    queryKey: ['recently-played'],
    queryFn: fetchRecentlyPlayed,
  });

  const items: PlayedTrack[] = data?.items || [];

  const hourCounts = Array.from({ length: 24 }, (_, i) => ({
    hour: `${i.toString().padStart(2, '0')}:00`,
    count: 0,
  }));

  for (const item of items) {
    const hour = new Date(item.played_at).getHours();
    hourCounts[hour].count += 1;
  }

  const maxCount = Math.max(...hourCounts.map((h) => h.count), 1);

  const chartData: ListeningHour[] = hourCounts.map((h) => ({
    hour: h.hour,
    count: h.count,
  }));

  if (isLoading) {
    return (
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Listening Hours</h3>
        <div className="h-48 animate-pulse bg-muted rounded" />
      </div>
    );
  }

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4">Listening Hours</h3>
      {items.length > 0 ? (
        <>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData}>
              <XAxis dataKey="hour" tick={{ fontSize: 9 }} interval={2} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip />
              <Bar dataKey="count" radius={[2, 2, 0, 0]}>
                {chartData.map((_, i) => (
                  <Cell key={i} fill={HOUR_COLORS[i % HOUR_COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <p className="text-xs text-muted-foreground mt-2 text-center">
            Based on last {items.length} plays
          </p>
        </>
      ) : (
        <p className="text-muted-foreground text-sm">No listening data available.</p>
      )}
    </div>
  );
}
