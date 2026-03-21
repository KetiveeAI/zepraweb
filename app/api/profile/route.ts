import { NextResponse } from 'next/server';
import { query } from '@/app/lib/db';
import { getSession } from '@/app/lib/auth';

export async function GET() {
  try {
    const session = await getSession();
    if (!session || !session.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { email, name } = session;

    // 1. Fetch Profile
    const profileRes = await query('SELECT * FROM zepra_profiles WHERE email = $1', [email]);
    let profile = profileRes.rows[0];

    if (!profile) {
      // Auto-create if not exists
      const newProfileRes = await query(
        'INSERT INTO zepra_profiles (email, pseudonym, newsletter_enabled) VALUES ($1, $2, $3) RETURNING *',
        [email, '', true]
      );
      profile = newProfileRes.rows[0];
    }

    const currentName = profile.pseudonym || name;
    
    let currentAvatar = session.avatar;
    if (profile.use_custom_avatar && profile.custom_avatar) {
       const publicUrl = process.env.KCD3_PUBLIC_URL || 'http://localhost:5662';
       currentAvatar = `${publicUrl}${profile.custom_avatar}`;
    }

    profile = { ...profile, effectiveAvatar: currentAvatar, originalAvatar: session.avatar };

    // 2. Fetch Donations
    const donationsRes = await query('SELECT * FROM project_donations WHERE email = $1 ORDER BY created_at DESC', [email]);
    const donations = donationsRes.rows;

    // 3. Fetch Badges (Total Likes across Discussions and Replies)
    const discLikesRes = await query('SELECT COALESCE(SUM(likes), 0) as total FROM project_discussions WHERE author = $1', [currentName]);
    const replyLikesRes = await query('SELECT COALESCE(SUM(likes), 0) as total FROM project_replies WHERE author = $1', [currentName]);
    
    const totalLikes = parseInt(discLikesRes.rows[0].total) + parseInt(replyLikesRes.rows[0].total);

    let badge = 'None';
    if (totalLikes >= 100) badge = 'Diamond';
    else if (totalLikes >= 50) badge = 'Gold';
    else if (totalLikes >= 20) badge = 'Silver';
    else if (totalLikes >= 5) badge = 'Bronze';

    // 4. Fetch User Posts (Discussions & Replies)
    const recentDiscussionsRes = await query('SELECT d.id, d.title, d.category, d.created_at, d.likes, (SELECT COUNT(*) FROM project_replies r WHERE r.discussion_id = d.id)::int as replies FROM project_discussions d WHERE d.author = $1 ORDER BY d.created_at DESC LIMIT 10', [currentName]);
    
    return NextResponse.json({
      success: true,
      profile,
      stats: {
        totalLikes,
        badge,
      },
      donations,
      recentDiscussions: recentDiscussionsRes.rows,
    });
  } catch (error) {
    console.error('Profile API Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const session = await getSession();
    if (!session || !session.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { pseudonym, newsletter_enabled } = body;

    const oldProfileRes = await query('SELECT pseudonym FROM zepra_profiles WHERE email = $1', [session.email]);
    const oldName = (oldProfileRes.rows[0]?.pseudonym) || session.name;

    let res = await query(
      `UPDATE zepra_profiles SET pseudonym = $1, newsletter_enabled = $2, updated_at = CURRENT_TIMESTAMP WHERE email = $3 RETURNING *`,
      [pseudonym || '', newsletter_enabled !== false, session.email]
    );

    if (res.rowCount === 0) {
      res = await query(
        `INSERT INTO zepra_profiles (email, pseudonym, newsletter_enabled, updated_at) VALUES ($1, $2, $3, CURRENT_TIMESTAMP) RETURNING *`,
        [session.email, pseudonym || '', newsletter_enabled !== false]
      );
    }

    const newName = pseudonym || session.name;

    // Update old author references to ensure they keep past posts and badges
    if (oldName && newName && oldName !== newName) {
      await query('UPDATE project_discussions SET author = $1 WHERE author = $2', [newName, oldName]);
      await query('UPDATE project_replies SET author = $1 WHERE author = $2', [newName, oldName]);
    }

    return NextResponse.json({ success: true, profile: res.rows[0] });
  } catch (error) {
    console.error('Profile PUT Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
