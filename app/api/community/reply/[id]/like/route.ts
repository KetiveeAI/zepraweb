import { NextResponse } from 'next/server';
import { query } from '@/app/lib/db';

export async function PUT(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params;
    const { action } = await request.json(); // 'like' or 'unlike'

    let result;
    if (action === 'unlike') {
      result = await query(
        'UPDATE project_replies SET likes = GREATEST(likes - 1, 0) WHERE id = $1 RETURNING likes',
        [id]
      );
    } else {
      result = await query(
        'UPDATE project_replies SET likes = likes + 1 WHERE id = $1 RETURNING likes',
        [id]
      );
    }

    if (result.rows.length === 0) {
      return NextResponse.json({ error: 'Reply not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, likes: result.rows[0].likes }, { status: 200 });
  } catch (error: any) {
    console.error('Like reply error:', error);
    return NextResponse.json(
      { error: 'Internal server error processing like' },
      { status: 500 }
    );
  }
}
