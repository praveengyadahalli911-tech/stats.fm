import Link from 'next/link';

export default function Page() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center">
      <div className="max-w-2xl">
        <div className="mb-6">
          <span className="text-6xl">🎵</span>
        </div>
        <h1 className="text-5xl font-bold mb-4">
          Your Spotify Stats,
          <span className="text-primary"> Visualized</span>
        </h1>
        <p className="text-lg text-muted-foreground mb-8">
          Dive deep into your listening habits. Discover your top artists, tracks, genres,
          mood patterns, and more — all in one beautiful dashboard.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="/auth" className="btn-primary text-lg px-8 py-3">
            Connect with Spotify
          </a>
          <Link href="/dashboard" className="btn-secondary text-lg px-8 py-3">
            View Demo Dashboard
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="card text-center">
            <div className="text-3xl mb-2">🎤</div>
            <h3 className="font-semibold mb-1">Top Artists & Tracks</h3>
            <p className="text-sm text-muted-foreground">
              See your most-played artists and songs across different time ranges
            </p>
          </div>
          <div className="card text-center">
            <div className="text-3xl mb-2">📊</div>
            <h3 className="font-semibold mb-1">Genre & Mood Analysis</h3>
            <p className="text-sm text-muted-foreground">
              Understand your music taste with genre breakdowns and mood scores
            </p>
          </div>
          <div className="card text-center">
            <div className="text-3xl mb-2">🎨</div>
            <h3 className="font-semibold mb-1">Shareable Cards</h3>
            <p className="text-sm text-muted-foreground">
              Generate beautiful personality cards to share with friends
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
