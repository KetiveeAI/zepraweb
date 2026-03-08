import { NextResponse } from 'next/server';
import { getSession } from '@/app/lib/auth';
import { query } from '@/app/lib/db';

export async function GET() {
  try {
    const session = await getSession();
    
    if (!session) {
      return NextResponse.json({ user: null }, { status: 200 });
    }

    let finalName = session.name;
    let finalAvatar = session.avatar;

    if (session.email) {
      try {
        const profileRes = await query('SELECT pseudonym, custom_avatar, use_custom_avatar FROM zepra_profiles WHERE email = $1', [session.email]);
        const profile = profileRes.rows[0];
        if (profile) {
          if (profile.pseudonym) {
            finalName = profile.pseudonym;
          }
          if (profile.use_custom_avatar && profile.custom_avatar) {
            const publicUrl = process.env.KCD3_PUBLIC_URL || 'http://localhost:5662';
            finalAvatar = `${publicUrl}${profile.custom_avatar}`;
          }
        }
      } catch (err) {
        console.error("Failed to fetch zepra_profiles in auth check:", err);
      }
    }

    const user = {
      ...session,
      name: finalName,
      accountName: session.name,
      avatar: finalAvatar,
    };

    return NextResponse.json({ user }, { status: 200 });
  } catch (error: any) {
    console.error('Session retrieval error:', error);
    return NextResponse.json({ error: 'Internal server error checking session' }, { status: 500 });
  }
}
