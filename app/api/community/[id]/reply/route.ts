import { NextResponse } from 'next/server';
import { query } from '@/app/lib/db';
import { getSession } from '@/app/lib/auth';
import { sendEmail } from '@/app/lib/mail';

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

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await context.params;
    const { content } = await request.json();

    if (!content) {
       return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const isSafe = await moderateContent(content);
    if (!isSafe) {
      return NextResponse.json({ 
        error: 'Your reply was flagged by our automated AI moderation system for violating community guidelines.' 
      }, { status: 400 });
    }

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
      'INSERT INTO project_replies (discussion_id, author, content) VALUES ($1, $2, $3) RETURNING *',
      [id, authorName, content]
    );

    const newReply = {
      ...result.rows[0],
      timestamp: result.rows[0].created_at
    };

    // Fetch OP email and discussion title for notification
    try {
      const opQuery = await query(
        `SELECT u.email, d.title, d.author 
         FROM project_discussions d 
         JOIN users u ON d.author = u.name 
         WHERE d.id = $1`,
        [id]
      );
      
      const op = opQuery.rows[0];
      
      // Don't send email if replying to yourself
      if (op && op.email && op.author !== session.name) {
        await sendEmail({
          to: op.email,
          subject: `New Reply to your Discussion: "${op.title}"`,
          html: `
            <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
              <h2>New Reply in Zepra Community</h2>
              <p><strong>${session.name}</strong> replied to your discussion <em>"${op.title}"</em>:</p>
              <blockquote style="border-left: 4px solid #3b82f6; padding-left: 16px; color: #4b5563; background: #f3f4f6; padding: 12px; border-radius: 4px;">
                ${content}
              </blockquote>
              <p style="margin-top: 24px;">
                <a href="https://reox.ketivee.com/community" style="background-color: #2563eb; color: white; padding: 10px 20px; text-decoration: none; border-radius: 6px; display: inline-block;">View Discussion</a>
              </p>
            </div>
          `
        });
      }

      // 2. Parse @mentions and send emails to mentioned users
      const mentionRegex = /@([a-zA-Z0-9_\s]+)/g;
      const mentions = [];
      let match;
      while ((match = mentionRegex.exec(content)) !== null) {
        // We trim trailing spaces that might be caught
        mentions.push(match[1].trim());
      }
      
      if (mentions.length > 0) {
        // Deduplicate mentions
        const uniqueMentions = [...new Set(mentions)];
        
        // Don't email the person who wrote the reply, or the OP if we already emailed them
        const mentionsToEmail = uniqueMentions.filter(m => 
          m !== session.name && 
          !(op && op.email && m === op.author)
        );
        
        if (mentionsToEmail.length > 0) {
          // Find emails for these users
          const mentionedUsersQuery = await query(
            `SELECT email, name FROM users WHERE name = ANY($1)`,
            [mentionsToEmail]
          );
          
          for (const mentionedUser of mentionedUsersQuery.rows) {
            if (mentionedUser.email) {
              await sendEmail({
                to: mentionedUser.email,
                subject: `You were mentioned in Zepra Community`,
                html: `
                  <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
                    <h2>You were mentioned!</h2>
                    <p><strong>${session.name}</strong> mentioned you in a reply inside the discussion <em>"${op.title}"</em>:</p>
                    <blockquote style="border-left: 4px solid #8b5cf6; padding-left: 16px; color: #4b5563; background: #f3f4f6; padding: 12px; border-radius: 4px;">
                      ${content}
                    </blockquote>
                    <p style="margin-top: 24px;">
                      <a href="https://reox.ketivee.com/community" style="background-color: #7c3aed; color: white; padding: 10px 20px; text-decoration: none; border-radius: 6px; display: inline-block;">View Mention</a>
                    </p>
                  </div>
                `
              });
            }
          }
        }
      }

    } catch (mailError) {
      console.error('Failed to send notification email:', mailError);
      // We don't fail the reply request if email fails
    }

    return NextResponse.json({ success: true, reply: newReply }, { status: 201 });
  } catch (error: any) {
    console.error('Reply insertion error:', error);
    return NextResponse.json(
      { error: 'Internal server error processing reply' },
      { status: 500 }
    );
  }
}

export async function GET(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params;

    const result = await query(
      `SELECT id, author, content, likes, created_at as timestamp, updated_at,
          (SELECT COALESCE(SUM(likes),0) FROM project_discussions pd WHERE pd.author = pr.author) +
          (SELECT COALESCE(SUM(likes),0) FROM project_replies pr2 WHERE pr2.author = pr.author) as author_likes,
          (SELECT u.role FROM users u LEFT JOIN zepra_profiles zp ON u.email = zp.email WHERE zp.pseudonym = pr.author OR u.username = pr.author LIMIT 1) as author_role,
          (SELECT u.email FROM users u LEFT JOIN zepra_profiles zp ON u.email = zp.email WHERE zp.pseudonym = pr.author OR u.username = pr.author LIMIT 1) as author_email,
          (SELECT u.avatar_url FROM users u LEFT JOIN zepra_profiles zp ON u.email = zp.email WHERE zp.pseudonym = pr.author OR u.username = pr.author LIMIT 1) as author_original_avatar,
          (SELECT zp.custom_avatar FROM zepra_profiles zp LEFT JOIN users u ON u.email = zp.email WHERE zp.pseudonym = pr.author OR u.username = pr.author LIMIT 1) as author_custom_avatar,
          (SELECT zp.use_custom_avatar FROM zepra_profiles zp LEFT JOIN users u ON u.email = zp.email WHERE zp.pseudonym = pr.author OR u.username = pr.author LIMIT 1) as author_use_custom_avatar
       FROM project_replies  pr
       WHERE discussion_id = $1 
       ORDER BY created_at ASC`,
      [id]
    );

    const publicUrl = process.env.KCD3_PUBLIC_URL || 'http://localhost:5662';
    const replies = result.rows.map((row: any) => {
        const { author_original_avatar, author_custom_avatar, author_use_custom_avatar, ...rest } = row;
        let finalAvatar = author_original_avatar;
        if (author_use_custom_avatar && author_custom_avatar) {
           finalAvatar = `${publicUrl}${author_custom_avatar}`;
        }
        return { ...rest, author_avatar: finalAvatar };
    });

    return NextResponse.json({ success: true, replies }, { status: 200 });
  } catch (error: any) {
    console.error('Fetch replies error:', error);
    return NextResponse.json(
      { error: 'Internal server error fetching replies' },
      { status: 500 }
    );
  }
}
