import { NextResponse } from 'next/server';
import { query } from '@/app/lib/db';
import { getSession } from '@/app/lib/auth';

export async function DELETE(request: Request, context: { params: Promise<{ id: string, replyId: string }> }) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id, replyId } = await context.params;

    // Check if user is owner or admin
    const checkOwnership = await query('SELECT author FROM project_replies WHERE id = $1 AND discussion_id = $2', [replyId, id]);
    if (checkOwnership.rows.length === 0) {
      return NextResponse.json({ error: 'Reply not found' }, { status: 404 });
    }

    let isOwner = checkOwnership.rows[0].author === session.name;
    
    if (!isOwner && session.email) {
       const profileRes = await query('SELECT pseudonym FROM zepra_profiles WHERE email = $1', [session.email]);
       if (profileRes.rows.length > 0 && profileRes.rows[0].pseudonym === checkOwnership.rows[0].author) {
         isOwner = true;
       }
    }

    const isAdmin = session.role === 'admin';

    if (!isOwner && !isAdmin) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    await query('DELETE FROM project_replies WHERE id = $1', [replyId]);
    
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error: any) {
    console.error('Delete reply error:', error);
    return NextResponse.json(
      { error: 'Internal server error deleting reply' },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request, context: { params: Promise<{ id: string, replyId: string }> }) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id, replyId } = await context.params;
    const { content } = await request.json();

    if (!content) {
       return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Check if user is owner or admin
    const checkOwnership = await query('SELECT author FROM project_replies WHERE id = $1 AND discussion_id = $2', [replyId, id]);
    if (checkOwnership.rows.length === 0) {
      return NextResponse.json({ error: 'Reply not found' }, { status: 404 });
    }

    let isOwner = checkOwnership.rows[0].author === session.name;
    
    if (!isOwner && session.email) {
       const profileRes = await query('SELECT pseudonym FROM zepra_profiles WHERE email = $1', [session.email]);
       if (profileRes.rows.length > 0 && profileRes.rows[0].pseudonym === checkOwnership.rows[0].author) {
         isOwner = true;
       }
    }

    const isAdmin = session.role === 'admin';

    if (!isOwner && !isAdmin) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const result = await query(
      'UPDATE project_replies SET content = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
      [content, replyId]
    );
    
    return NextResponse.json({ success: true, reply: result.rows[0] }, { status: 200 });
  } catch (error: any) {
    console.error('Update reply error:', error);
    return NextResponse.json(
      { error: 'Internal server error updating reply' },
      { status: 500 }
    );
  }
}
