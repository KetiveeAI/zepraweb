import { NextResponse } from 'next/server';
import { query } from '@/app/lib/db';

export async function PUT(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params;
    const body = await request.json().catch(() => ({}));
    const action = body.action || 'like'; // Default to like for backwards compatibility

    let result;
    
    if (action === 'unlike') {
      result = await query(
        'UPDATE project_discussions SET likes = GREATEST(COALESCE(likes, 0) - 1, 0) WHERE id = $1 RETURNING *',
        [id]
      );
    } else {
      result = await query(
        'UPDATE project_discussions SET likes = COALESCE(likes, 0) + 1 WHERE id = $1 RETURNING *',
        [id]
      );
    }

    if (result.rows.length === 0) {
      return NextResponse.json({ error: 'Discussion not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, likes: result.rows[0].likes }, { status: 200 });
  } catch (error: any) {
    console.error('Like update error:', error);
    return NextResponse.json(
      { error: 'Internal server error processing like' },
      { status: 500 }
    );
  }
}
