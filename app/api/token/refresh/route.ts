import { refreshAccessToken } from '../../../../lib/spotify';
import { cookies } from 'next/headers';

export async function POST() {
  const refreshToken = cookies().get('refresh_token')?.value;

  if (!refreshToken) {
    return new Response(JSON.stringify({ error: 'No refresh token' }), { status: 401 });
  }

  try {
    const token = await refreshAccessToken(refreshToken);

    if (!token.access_token) {
      return new Response(JSON.stringify({ error: 'Refresh failed' }), { status: 401 });
    }

    const cookieStore = cookies();
    cookieStore.set('access_token', token.access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: token.expires_in || 3600,
    });

    if (token.refresh_token) {
      cookieStore.set('refresh_token', token.refresh_token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        path: '/',
        maxAge: 30 * 24 * 60 * 60,
      });
    }

    return new Response(JSON.stringify({ success: true }));
  } catch {
    return new Response(JSON.stringify({ error: 'Refresh failed' }), { status: 500 });
  }
}
