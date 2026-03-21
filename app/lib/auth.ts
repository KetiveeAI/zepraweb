import { SignJWT, jwtVerify, decodeJwt } from 'jose';
import { cookies } from 'next/headers';

const SECRET_KEY = new TextEncoder().encode(
  process.env.JWT_SECRET || 'zepra_engine_super_secret_local_dev_key_only_123!'
);

const SSO_SECRET_KEY = new TextEncoder().encode(
  process.env.SSO_JWT_SECRET || '4aDg9$Lf3!cPzP@Xr7Kb2^NjUeWqZ1tV'
);

export async function exchangeCodeForToken(code: string) {
  const res = await fetch("http://localhost:26801/oauth/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      code,
      client_id: process.env.KETIVEE_CLIENT_ID!,
      client_secret: process.env.KETIVEE_CLIENT_SECRET!,
      redirect_uri: process.env.KETIVEE_REDIRECT_URI!,
    }),
  });
  return res.json();
}

export async function getUserProfile(accessToken: string) {
  const res = await fetch("http://localhost:26801/oauth/userinfo", {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  return res.json();
}

export async function signToken(payload: any) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(SECRET_KEY);
}

export async function verifyToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, SECRET_KEY);
    return payload;
  } catch (err) {
    return null;
  }
}

export async function setSession(user: { id: number; email: string; name: string; avatar: string; role: string }) {
  const token = await signToken(user);
  
  const cookieStore = await cookies();
  cookieStore.set('session', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7, // 1 week
    path: '/',
  });
}

export async function getSession() {
  const cookieStore = await cookies();
  
  // 1. Try Ketivee SSO Auth Token First
  const ssoToken = cookieStore.get('authToken')?.value;
  if (ssoToken) {
    try {
      const payload: any = decodeJwt(ssoToken);
      const isExpired = payload.exp && payload.exp * 1000 < Date.now();
      if (isExpired) {
        throw new Error("SSO Token Expired");
      }
      
      const userInfoStr = cookieStore.get('userInfo')?.value;
      if (userInfoStr) {
        try {
          const userInfo = JSON.parse(decodeURIComponent(userInfoStr));
          const firstName = userInfo.firstName || '';
          const lastName = userInfo.lastName || '';
          const fullName = `${firstName} ${lastName}`.trim();

          // Fallbacks for name and avatar
          const emailPrefix = userInfo.email ? userInfo.email.split('@')[0] : 'Unknown';
          const name = fullName || userInfo.username || emailPrefix;
          const avatarLetter1 = firstName?.[0] || userInfo.email?.[0] || 'U';
          const avatarLetter2 = lastName?.[0] || '';

          return {
            id: userInfo.id,
            email: userInfo.email,
            name: name,
            avatar: (avatarLetter1.toUpperCase() + avatarLetter2.toUpperCase()).slice(0, 2),
            role: userInfo.role || 'user'
          };
        } catch (e) {
          console.error("Failed to parse userInfo cookie", e);
        }
      }
      
      return {
        id: payload.userId || payload.sub,
        email: payload.email || '',
        name: payload.username || String(payload.email || '').split('@')[0] || 'Unknown',
        avatar: (String(payload.email || 'U')[0]).toUpperCase(),
        role: payload.role || 'user'
      };
    } catch (err) {
      console.error("SSO token verification failed", err);
    }
  }

  // 2. Try local Zepra session as fallback
  const token = cookieStore.get('session')?.value;
  if (!token) return null;
  
  return await verifyToken(token);
}

export async function destroySession() {
  const cookieStore = await cookies();
  cookieStore.delete('session');
  // Clear SSO cookies
  cookieStore.delete('authToken');
  cookieStore.delete('userInfo');
}
