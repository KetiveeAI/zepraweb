import { NextResponse } from 'next/server';
import dbConnect, { DocVersion } from '@/app/lib/mongodb';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get('slug');
    const version = searchParams.get('version');

    if (!slug || !version) {
      return NextResponse.json({ error: 'Missing slug or version parameter' }, { status: 400 });
    }

    await dbConnect();
    
    // Find the specific version
    const doc = await DocVersion.findOne({ slug, version });

    if (!doc) {
      return NextResponse.json({ error: 'Document version not found' }, { status: 404 });
    }

    return NextResponse.json({ 
      slug: doc.slug,
      version: doc.version,
      content: doc.content,
      createdAt: doc.createdAt
    }, { status: 200 });
  } catch (error) {
    console.error('Error fetching doc content:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
