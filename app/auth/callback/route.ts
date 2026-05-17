import { cookies } from 'next/headers';
import { getAccessToken } from '../../../lib/spotify';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  const error = url.searchParams.get('error');
  const ver = cookies().get('pkce_verifier')?.value;

  if (error || !code || !ver) {
    return Response.redirect(`${process.env.NEXT_PUBLIC_SITE_URL || ''}/?error=auth_failed`);
  }

  try {
    const token = await getAccessToken(code, ver);

    if (!token.access_token) {
      return Response.redirect(`${process.env.NEXT_PUBLIC_SITE_URL || ''}/?error=auth_failed`);
    }

    const cookieStore = cookies();
    cookieStore.set('access_token', token.access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: token.expires_in || 3600,
    });

    if (token.refresh_token) {
      cookieStore.set('refresh_token', token.refresh_token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 30 * 24 * 60 * 60,
      });
    }

    return Response.redirect(`${process.env.NEXT_PUBLIC_SITE_URL || ''}/dashboard`);
  } catch {
    return Response.redirect(`${process.env.NEXT_PUBLIC_SITE_URL || ''}/?error=auth_failed`);
  }
}
