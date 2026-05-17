'use client';

import { useQuery } from '@tanstack/react-query';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { getMoodLabel, getMoodEmoji } from '../../../utils/auth';

interface MoodData {
  valence: number;
  energy: number;
  danceability: number;
}

interface Props {
  timeRange: 'short_term' | 'medium_term' | 'long_term';
}

async function fetchMood(timeRange: string) {
  const res = await fetch(`/api/spotify/mood-score?time_range=${timeRange}`, { credentials: 'include' });
  if (!res.ok) throw new Error('Failed to fetch');
  return res.json();
}

const MOOD_COLORS = {
  valence: '#1DB954',
  energy: '#f59e0b',
  danceability: '#8b5cf6',
};

export default function MoodScore({ timeRange }: Props) {
  const { data, isLoading } = useQuery({
    queryKey: ['mood', timeRange],
    queryFn: () => fetchMood(timeRange),
  });

  const mood: MoodData = data || { valence: 0.5, energy: 0.5, danceability: 0.5 };

  const chartData = [
    { name: 'Valence', value: mood.valence * 100, color: MOOD_COLORS.valence },
    { name: 'Energy', value: mood.energy * 100, color: MOOD_COLORS.energy },
    { name: 'Danceability', value: mood.danceability * 100, color: MOOD_COLORS.danceability },
  ];

  if (isLoading) {
    return (
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Mood & Energy</h3>
        <div className="h-48 animate-pulse bg-muted rounded" />
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Mood & Energy</h3>
        <span className="text-2xl">{getMoodEmoji(mood.valence)}</span>
      </div>
      <div className="mb-4">
        <p className="text-sm text-muted-foreground">
          Your listening mood is <span className="text-primary font-medium">{getMoodLabel(mood.valence)}</span>
        </p>
      </div>
      <ResponsiveContainer width="100%" height={160}>
        <BarChart data={chartData}>
          <XAxis dataKey="name" tick={{ fontSize: 11 }} />
          <YAxis tick={{ fontSize: 10 }} tickFormatter={(v) => `${v}%`} />
          <Tooltip formatter={(value: number) => `${value.toFixed(0)}%`} />
          <Bar dataKey="value" radius={[4, 4, 0, 0]}>
            {chartData.map((entry, i) => (
              <Cell key={i} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="grid grid-cols-3 gap-4 mt-4">
        <div className="text-center">
          <p className="text-2xl font-bold" style={{ color: MOOD_COLORS.valence }}>
            {(mood.valence * 100).toFixed(0)}%
          </p>
          <p className="text-xs text-muted-foreground">Valence</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold" style={{ color: MOOD_COLORS.energy }}>
            {(mood.energy * 100).toFixed(0)}%
          </p>
          <p className="text-xs text-muted-foreground">Energy</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold" style={{ color: MOOD_COLORS.danceability }}>
            {(mood.danceability * 100).toFixed(0)}%
          </p>
          <p className="text-xs text-muted-foreground">Danceability</p>
        </div>
      </div>
    </div>
  );
}
