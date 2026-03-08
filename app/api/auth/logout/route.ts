import { NextResponse } from 'next/server';
import { destroySession } from '@/app/lib/auth';

export async function POST() {
  try {
    await destroySession();
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error: any) {
    console.error('Logout error:', error);
    return NextResponse.json({ error: 'Internal server error processing logout' }, { status: 500 });
  }
}
