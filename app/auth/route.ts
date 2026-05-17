import { cookies } from 'next/headers';
import { getRandomString, generateCodeChallenge } from '../../utils/auth';

export async function GET() {
  const verifier = getRandomString(43);
  const challenge = await generateCodeChallenge(verifier);

  cookies().set('pkce_verifier', verifier, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 600,
  });

  const redirectUri = `${process.env.NEXT_PUBLIC_SITE_URL || ''}/auth/callback`;
  const scopes = [
    'user-read-recently-played',
    'user-top-read',
    'user-read-private',
    'user-read-email',
  ];

  const params = new URLSearchParams({
    client_id: process.env.SPOTIFY_CLIENT_ID || '',
    response_type: 'code',
    redirect_uri: redirectUri,
    scope: scopes.join(' '),
    code_challenge: challenge,
    code_challenge_method: 'S256',
  });

  return Response.redirect(`https://accounts.spotify.com/authorize?${params.toString()}`);
}
