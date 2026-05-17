export const getRandomString = (length: number) =>
  Array.from(crypto.getRandomValues(new Uint8Array(length)))
    .map((n) => 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~'[n % 64])
    .join('');

export const generateCodeChallenge = async (verifier: string) => {
  const buffer = new TextEncoder().encode(verifier);
  const digest = await crypto.subtle.digest('SHA-256', buffer);
  return btoa(String.fromCharCode(...new Uint8Array(digest)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
};

export const formatTimeRange = (range: string) => {
  switch (range) {
    case 'short_term': return 'Last 4 Weeks';
    case 'medium_term': return 'Last 6 Months';
    case 'long_term': return 'All Time';
    default: return 'Last 4 Weeks';
  }
};

export const formatNumber = (n: number) => {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return n.toString();
};

export const chunkArray = <T>(arr: T[], size: number): T[][] => {
  const chunks: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
};

export const getMoodLabel = (valence: number) => {
  if (valence >= 0.7) return 'Happy';
  if (valence >= 0.4) return 'Neutral';
  return 'Melancholy';
};

export const getMoodEmoji = (valence: number) => {
  if (valence >= 0.7) return '😊';
  if (valence >= 0.4) return '😐';
  return '😢';
};
