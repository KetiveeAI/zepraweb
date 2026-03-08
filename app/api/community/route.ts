import { NextResponse } from 'next/server';
import { query, initializeDB } from '@/app/lib/db';
import { getSession } from '@/app/lib/auth';

async function moderateContent(text: string): Promise<boolean> {
  try {
    const prompt = `You are a strict automated forum moderator. Analyze this post and determine if it is toxic, hateful, spam, or violates community guidelines. Reply with exactly one word: "ACCEPT" if it is safe, or "REJECT" if it is inappropriate.\n\nUser Post: "${text}"`;
    
    const res = await fetch('http://localhost:11434/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        model: 'llama3.2', // using general llama3 variant, can fallback
        prompt: prompt,
        stream: false 
      })
    });
    
    if (res.ok) {
      const data = await res.json();
      const responseText = data.response?.trim().toUpperCase() || '';
      if (responseText.includes('REJECT')) {
        return false;
      }
    }
  } catch (error) {
    console.error("AI Moderation Service Unreachable or Failed:", error);
    // Fail open if the local AI node is down so the community doesn't break entirely.
  }
  return true;
}


export async function GET(request: Request) {
  try {
    await initializeDB();
    const { searchParams } = new URL(request.url);
    const q = searchParams.get('q');
    
    let result;
    if (q) {
      result = await query(`
        SELECT d.*, COUNT(r.id)::int as replies,
          (SELECT COALESCE(SUM(likes),0) FROM project_discussions pd WHERE pd.author = d.author) +
          (SELECT COALESCE(SUM(likes),0) FROM project_replies pr WHERE pr.author = d.author) as author_likes,
          (SELECT u.role FROM users u LEFT JOIN zepra_profiles zp ON u.email = zp.email WHERE zp.pseudonym = d.author OR u.username = d.author LIMIT 1) as author_role,
          (SELECT u.email FROM users u LEFT JOIN zepra_profiles zp ON u.email = zp.email WHERE zp.pseudonym = d.author OR u.username = d.author LIMIT 1) as author_email,
          (SELECT u.avatar_url FROM users u LEFT JOIN zepra_profiles zp ON u.email = zp.email WHERE zp.pseudonym = d.author OR u.username = d.author LIMIT 1) as author_original_avatar,
          (SELECT zp.custom_avatar FROM zepra_profiles zp LEFT JOIN users u ON u.email = zp.email WHERE zp.pseudonym = d.author OR u.username = d.author LIMIT 1) as author_custom_avatar,
          (SELECT zp.use_custom_avatar FROM zepra_profiles zp LEFT JOIN users u ON u.email = zp.email WHERE zp.pseudonym = d.author OR u.username = d.author LIMIT 1) as author_use_custom_avatar
        FROM project_discussions d
        LEFT JOIN project_replies r ON d.id = r.discussion_id
        WHERE d.title ILIKE $1 OR d.content ILIKE $1
        GROUP BY d.id
        ORDER BY d.created_at DESC
      `, [`%${q}%`]);
    } else {
      result = await query(`
        SELECT d.*, COUNT(r.id)::int as replies,
          (SELECT COALESCE(SUM(likes),0) FROM project_discussions pd WHERE pd.author = d.author) +
          (SELECT COALESCE(SUM(likes),0) FROM project_replies pr WHERE pr.author = d.author) as author_likes,
          (SELECT u.role FROM users u LEFT JOIN zepra_profiles zp ON u.email = zp.email WHERE zp.pseudonym = d.author OR u.username = d.author LIMIT 1) as author_role,
          (SELECT u.email FROM users u LEFT JOIN zepra_profiles zp ON u.email = zp.email WHERE zp.pseudonym = d.author OR u.username = d.author LIMIT 1) as author_email,
          (SELECT u.avatar_url FROM users u LEFT JOIN zepra_profiles zp ON u.email = zp.email WHERE zp.pseudonym = d.author OR u.username = d.author LIMIT 1) as author_original_avatar,
          (SELECT zp.custom_avatar FROM zepra_profiles zp LEFT JOIN users u ON u.email = zp.email WHERE zp.pseudonym = d.author OR u.username = d.author LIMIT 1) as author_custom_avatar,
          (SELECT zp.use_custom_avatar FROM zepra_profiles zp LEFT JOIN users u ON u.email = zp.email WHERE zp.pseudonym = d.author OR u.username = d.author LIMIT 1) as author_use_custom_avatar
        FROM project_discussions d
        LEFT JOIN project_replies r ON d.id = r.discussion_id
        GROUP BY d.id
        ORDER BY d.created_at DESC
      `);
    }

    const publicUrl = process.env.KCD3_PUBLIC_URL || 'http://localhost:5662';
    const discussions = result.rows.map((row: any) => {
        const { author_original_avatar, author_custom_avatar, author_use_custom_avatar, created_at, ...rest } = row;
        let finalAvatar = author_original_avatar;
        if (author_use_custom_avatar && author_custom_avatar) {
           finalAvatar = `${publicUrl}${author_custom_avatar}`;
        }
        return { ...rest, author_avatar: finalAvatar, timestamp: created_at };
    });

    return NextResponse.json({ success: true, discussions }, { status: 200 });
  } catch (error: any) {
    console.error('Fetch discussions error:', error);
    return NextResponse.json(
      { error: 'Internal server error fetching discussions' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await initializeDB();
    const { title, content, category } = await request.json();

    if (!title || !content || !category) {
       return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const isSafe = await moderateContent(`${title}\n${content}`);
    if (!isSafe) {
      return NextResponse.json({ 
        error: 'Your post was flagged by our automated AI moderation system for violating community guidelines.' 
      }, { status: 400 });
    }

    // Attempt to use community pseudonym instead of global SSO name
    let authorName = session.name;
    try {
      if (session.email) {
        const profileRes = await query('SELECT pseudonym FROM zepra_profiles WHERE email = $1', [session.email]);
        if (profileRes.rows[0] && profileRes.rows[0].pseudonym) {
          authorName = profileRes.rows[0].pseudonym;
        }
      }
    } catch(err) {
      console.error("Failed to fetch pseudonym:", err);
    }

    const result = await query(
      'INSERT INTO project_discussions (author, title, content, category) VALUES ($1, $2, $3, $4) RETURNING *',
      [authorName, title, content, category]
    );

    const newDiscussion = {
      ...result.rows[0],
      timestamp: result.rows[0].created_at,
      replies: 0
    };

    return NextResponse.json({ success: true, discussion: newDiscussion }, { status: 201 });
  } catch (error: any) {
    console.error('Discussion insertion error:', error);
    return NextResponse.json(
      { error: 'Internal server error processing discussion' },
      { status: 500 }
    );
  }
}
