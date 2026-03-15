import { NextResponse } from 'next/server';
import crypto from 'crypto';

export async function GET(request: Request) {
  // Try to redirect back where the user came from or default to /settings
  const url = new URL(request.url);
  const returnTo = url.searchParams.get('returnTo') || '/settings';
  
  // Need to be careful. The returnTo shouldn't be the callback itself. Instead the OAuth
  // callback redirect_uri is fixed. We could pass returnTo in the state param.
  const state = encodeURIComponent(JSON.stringify({ returnTo }));

  const clientId = process.env.KETIVEE_CLIENT_ID;
  const redirectUri = process.env.KETIVEE_REDIRECT_URI;
  
  if (!clientId || !redirectUri) {
    return NextResponse.json({ error: 'Missing OAuth configuration' }, { status: 500 });
  }

  const authUrl = `http://localhost:26801/oauth/authorize?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=code&scope=profile%20email&state=${state}`;

  return NextResponse.redirect(authUrl);
}

// Support POST just in case there are form submissions
export async function POST(request: Request) {
  const state = encodeURIComponent(JSON.stringify({ returnTo: '/settings' }));

  const clientId = process.env.KETIVEE_CLIENT_ID;
  const redirectUri = process.env.KETIVEE_REDIRECT_URI;
  
  if (!clientId || !redirectUri) {
    return NextResponse.json({ error: 'Missing OAuth configuration' }, { status: 500 });
  }

  const authUrl = `http://localhost:26801/oauth/authorize?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=code&scope=profile%20email&state=${state}`;

  return NextResponse.redirect(authUrl);
}
