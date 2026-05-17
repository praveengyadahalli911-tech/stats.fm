import '../styles/globals.css';
import React from 'react';
import { Providers } from './providers';

export const metadata = {
  title: 'Stats.fm - Your Spotify Listening Stats',
  description: 'Explore your Spotify listening habits with detailed analytics, genre breakdowns, and shareable personality cards.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <div className="min-h-screen bg-background text-foreground">
            <nav className="border-b border-border">
              <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
                <a href="/" className="text-xl font-bold text-primary">
                  Stats.fm
                </a>
                <div className="flex items-center space-x-4">
                  <a href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Home
                  </a>
                  <a href="/dashboard" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Dashboard
                  </a>
                </div>
              </div>
            </nav>
            <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
