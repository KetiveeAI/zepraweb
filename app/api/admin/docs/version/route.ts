import { NextResponse } from 'next/server';
import dbConnect, { DocVersion } from '@/app/lib/mongodb';

export async function POST(request: Request) {
  try {
    // In a real scenario, you should add Authentication middleware here to ensure only admins can post
    const { slug, version, content } = await request.json();

    if (!slug || !version || !content) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    await dbConnect();
    
    // Upsert the version to handle updates if the same version is posted again
    const doc = await DocVersion.findOneAndUpdate(
      { slug, version },
      { content, createdAt: new Date() },
      { upsert: true, new: true }
    );

    return NextResponse.json({ success: true, doc }, { status: 201 });
  } catch (error) {
    console.error('Error saving doc version:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
