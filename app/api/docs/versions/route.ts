import { NextResponse } from 'next/server';
import dbConnect, { DocVersion } from '@/app/lib/mongodb';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get('slug');

    if (!slug) {
      return NextResponse.json({ error: 'Missing slug parameter' }, { status: 400 });
    }

    await dbConnect();
    
    // Find all versions for this slug, sorted by creation date descending
    const versions = await DocVersion.find({ slug })
      .select('version createdAt -_id')
      .sort({ createdAt: -1 });

    return NextResponse.json({ versions }, { status: 200 });
  } catch (error) {
    console.error('Error fetching doc versions:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
