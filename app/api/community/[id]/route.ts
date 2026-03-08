import { NextResponse } from 'next/server';
import { query } from '@/app/lib/db';
import { getSession } from '@/app/lib/auth';

export async function DELETE(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await context.params;

    // Check if user is owner or admin
    const checkOwnership = await query('SELECT author FROM project_discussions WHERE id = $1', [id]);
    if (checkOwnership.rows.length === 0) {
      return NextResponse.json({ error: 'Discussion not found' }, { status: 404 });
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

    await query('DELETE FROM project_discussions WHERE id = $1', [id]);
    
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error: any) {
    console.error('Delete discussion error:', error);
    return NextResponse.json(
      { error: 'Internal server error deleting discussion' },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await context.params;
    const { title, content, category } = await request.json();

    if (!title || !content || !category) {
       return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Check if user is owner or admin
    const checkOwnership = await query('SELECT author FROM project_discussions WHERE id = $1', [id]);
    if (checkOwnership.rows.length === 0) {
      return NextResponse.json({ error: 'Discussion not found' }, { status: 404 });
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
      'UPDATE project_discussions SET title = $1, content = $2, category = $3, updated_at = CURRENT_TIMESTAMP WHERE id = $4 RETURNING *',
      [title, content, category, id]
    );
    
    return NextResponse.json({ success: true, discussion: result.rows[0] }, { status: 200 });
  } catch (error: any) {
    console.error('Update discussion error:', error);
    return NextResponse.json(
      { error: 'Internal server error updating discussion' },
      { status: 500 }
    );
  }
}
