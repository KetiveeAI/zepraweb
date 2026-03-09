import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/app/lib/auth';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';
import db from '@/app/lib/db';

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session || !session.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get('file') as File;
    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    // Checking for 5MB limit on community image uploads
    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json({ error: 'File size must be below 5MB' }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const ext = file.name.split('.').pop() || 'png';
    const filename = `${Date.now()}-${Math.random().toString(36).substring(7)}.${ext}`;
    
    const baseUploadDir = process.env.LOCAL_STORAGE_PATH || '/mnt/database/kcloud/data';
    const date = new Date();
    const year = date.getFullYear().toString();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    
    // Create Year/Month folder structure: e.g. /mnt/database/kcloud/data/2026/03
    const uploadDir = path.join(baseUploadDir, year, month);

    // Ensure directory exists
    try {
      await mkdir(uploadDir, { recursive: true });
    } catch (err) {
      // Ignore if exists
    }
    
    const filePath = path.join(uploadDir, filename);
    await writeFile(filePath, buffer);

    // Track the image in the database
    await db.query(
      `INSERT INTO project_images (filename, uploader_email, original_name, mime_type, size) 
       VALUES ($1, $2, $3, $4, $5)`,
      [filename, session.email, file.name, file.type, file.size]
    );

    // Return the new URL structure handled by our custom API route
    return NextResponse.json({ 
      success: true, 
      url: `/api/images/${year}/${month}/${filename}`
    });
  } catch (error) {
    console.error('Community image upload error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
