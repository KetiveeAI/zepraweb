import { exchangeCodeForToken, getUserProfile, setSession } from '@/app/lib/auth';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');

  // We could implement state verification here if we had previously set a cookie with the state
  if (!code) {
    return redirect('/?error=no_code');
  }

  try {
    const tokens = await exchangeCodeForToken(code);
    
    if (!tokens || !tokens.access_token) {
      console.error("Failed to get tokens from OAuth code exchange", tokens);
      return redirect('/?error=invalid_grant');
    }

    const userProfile = await getUserProfile(tokens.access_token);
    
    if (!userProfile) {
      console.error("Failed to get user profile with access token");
      return redirect('/?error=profile_fetch_failed');
    }

    // Set secure cookies for access_token and refresh_token
    const cookieStore = await cookies();
    cookieStore.set('authToken', tokens.access_token, {
      httpOnly: true, 
      secure: process.env.NODE_ENV === 'production', 
      sameSite: 'lax',
      maxAge: tokens.expires_in || 3600,
      path: '/'
      // Wait, let's not set domain unless it's production .ketivee.com here because localhost doesn't work well
      // domain: '.ketivee.com',
    });
    
    if (tokens.refresh_token) {
      cookieStore.set('refreshToken', tokens.refresh_token, {
        httpOnly: true, 
        secure: process.env.NODE_ENV === 'production', 
        sameSite: 'lax',
        maxAge: 30 * 24 * 60 * 60,
        path: '/'
      });
    }
    
    // Encode userInfo string so lib/auth.ts can parse it (based on existing logic for SSO)
    cookieStore.set('userInfo', encodeURIComponent(JSON.stringify(userProfile)), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 30 * 24 * 60 * 60,
      path: '/'
    });

    // Also set our local session since lib/auth.ts checks this 
    // Wait, by adding authToken and userInfo, we've fulfilled the SSO block in lib/auth.ts
    // In fact we could also set the local Zepra session JWT.
    
    // Fallback: name, email, avatar mapping as expected by setSession
    const mappedUser = {
      id: userProfile.id,
      email: userProfile.email,
      name: userProfile.firstName ? `${userProfile.firstName} ${userProfile.lastName || ''}`.trim() : (userProfile.username || userProfile.email.split('@')[0]),
      avatar: userProfile.avatar || (userProfile.firstName?.[0] || 'U').toUpperCase(),
      role: userProfile.role || 'user'
    };

    await setSession(mappedUser);

    return redirect('/settings');

  } catch (error) {
    console.error("OAuth callback error", error);
    return redirect('/?error=internal_server_error');
  }
}
