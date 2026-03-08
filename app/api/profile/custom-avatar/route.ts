import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/app/lib/db';
import { getSession } from '@/app/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session || !session.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get('param') as File; // KCD3 specific 'param' field
    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    if (file.size > 1024 * 1024) {
      return NextResponse.json({ error: 'File size must be below 1MB' }, { status: 400 });
    }

    // Pass the payload directly to the internal KCD3 microservice securely
    const kcd3Url = process.env.KCD3_INTERNAL_URL || 'http://localhost:5662';
    
    // Create new FormData mapped for KCD3
    const forwardFormData = new FormData();
    forwardFormData.append('file', file);

    let kcd3Res;
    try {
      kcd3Res = await fetch(`${kcd3Url}/v1/upload/avatar`, {
        method: 'POST',
        headers: {
          'X-User-ID': session.email, // using email as ID for zepra
        },
        body: forwardFormData
      });
    } catch (fetchErr) {
      console.error("KCD3 Fetch Network Error (possibly down):", fetchErr);
      return NextResponse.json({ error: 'KCD3 upload service is currently offline. Please try again later.' }, { status: 502 });
    }

    if (!kcd3Res.ok) {
        const errText = await kcd3Res.text();
        console.error('KCD3 Upload Failed:', errText);
        return NextResponse.json({ error: 'KCD3 processing failed: ' + errText }, { status: 502 });
    }

    const kcd3Data = await kcd3Res.json();
    const cdnPath = kcd3Data.url; 

    // Store the path inside the zepra_profiles table
    await query(`
      INSERT INTO zepra_profiles (email, custom_avatar, use_custom_avatar, updated_at) 
      VALUES ($1, $2, TRUE, CURRENT_TIMESTAMP)
      ON CONFLICT (email) 
      DO UPDATE SET custom_avatar = EXCLUDED.custom_avatar, use_custom_avatar = TRUE, updated_at = CURRENT_TIMESTAMP
    `, [session.email, cdnPath]);

    const publicCdnUrl = process.env.KCD3_PUBLIC_URL || kcd3Url;

    return NextResponse.json({ 
      success: true, 
      path: cdnPath,
      url: `${publicCdnUrl}${cdnPath}`
    });
  } catch (error) {
    console.error('Avatar upload error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session || !session.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const useCustom = Boolean(body.useCustom);

    await query(`
      INSERT INTO zepra_profiles (email, use_custom_avatar, updated_at) 
      VALUES ($1, $2, CURRENT_TIMESTAMP)
      ON CONFLICT (email) 
      DO UPDATE SET use_custom_avatar = EXCLUDED.use_custom_avatar, updated_at = CURRENT_TIMESTAMP
    `, [session.email, useCustom]);

    return NextResponse.json({ success: true, useCustom });
  } catch (error) {
    console.error('Avatar toggle error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
