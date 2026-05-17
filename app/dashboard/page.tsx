'use client';

import { useState } from 'react';
import TopArtists from './components/TopArtists';
import TopTracks from './components/TopTracks';
import GenreBreakdown from './components/GenreBreakdown';
import MoodScore from './components/MoodScore';
import ListeningHeatmap from './components/ListeningHeatmap';
import PersonalityCard from './components/PersonalityCard';

type TimeRange = 'short_term' | 'medium_term' | 'long_term';

export default function DashboardPage() {
  const [timeRange, setTimeRange] = useState<TimeRange>('short_term');

  const ranges: { value: TimeRange; label: string }[] = [
    { value: 'short_term', label: '4 Weeks' },
    { value: 'medium_term', label: '6 Months' },
    { value: 'long_term', label: 'All Time' },
  ];

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold">Your Listening Stats</h1>
          <p className="text-muted-foreground mt-1">
            Explore your Spotify listening habits
          </p>
        </div>
        <div className="flex items-center bg-secondary rounded-lg p-1">
          {ranges.map((range) => (
            <button
              key={range.value}
              onClick={() => setTimeRange(range.value)}
              className={`px-4 py-2 text-sm rounded-md transition-all ${
                timeRange === range.value
                  ? 'bg-primary text-primary-foreground font-medium'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <TopArtists timeRange={timeRange} />
        <TopTracks timeRange={timeRange} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <GenreBreakdown timeRange={timeRange} />
        <MoodScore timeRange={timeRange} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <ListeningHeatmap />
        <PersonalityCard timeRange={timeRange} />
      </div>
    </div>
  );
}
