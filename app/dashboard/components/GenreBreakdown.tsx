'use client';

import { useQuery } from '@tanstack/react-query';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface GenreData {
  genre: string;
  pct: number;
}

interface Props {
  timeRange: 'short_term' | 'medium_term' | 'long_term';
}

async function fetchGenres(timeRange: string) {
  const res = await fetch(`/api/spotify/genre-analysis?time_range=${timeRange}`, { credentials: 'include' });
  if (!res.ok) throw new Error('Failed to fetch');
  return res.json();
}

const COLORS = ['#1DB954', '#1ed760', '#158f3f', '#1a6b2e', '#125422', '#0e3d18', '#0a2e11', '#07200b'];

export default function GenreBreakdown({ timeRange }: Props) {
  const { data, isLoading } = useQuery({
    queryKey: ['genres', timeRange],
    queryFn: () => fetchGenres(timeRange),
  });

  const genres: GenreData[] = data?.genres?.slice(0, 8) || [];

  if (isLoading) {
    return (
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Genre Breakdown</h3>
        <div className="h-48 animate-pulse bg-muted rounded" />
      </div>
    );
  }

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4">Genre Breakdown</h3>
      {genres.length > 0 ? (
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={genres} layout="vertical" margin={{ left: 20 }}>
            <XAxis type="number" tick={{ fontSize: 11 }} tickFormatter={(v) => `${v.toFixed(0)}%`} />
            <YAxis type="category" dataKey="genre" tick={{ fontSize: 10 }} width={80} />
            <Tooltip formatter={(value: number) => `${value.toFixed(1)}%`} />
            <Bar dataKey="pct" radius={[0, 4, 4, 0]}>
              {genres.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      ) : (
        <p className="text-muted-foreground text-sm">No genre data available.</p>
      )}
    </div>
  );
}
