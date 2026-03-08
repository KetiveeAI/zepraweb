import { NextResponse } from 'next/server';
import { query, initializeDB } from '@/app/lib/db';
import bcrypt from 'bcryptjs';
import { setSession } from '@/app/lib/auth';

export async function POST(request: Request) {
  try {
    await initializeDB();
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Missing email or password' }, { status: 400 });
    }

    const result = await query('SELECT id, email, password, name, avatar, role FROM users WHERE email = $1', [email]);
    
    if (result.rows.length === 0) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    const user = result.rows[0];

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    // Remove password from object before making session payload
    delete user.password;

    await setSession(user);

    return NextResponse.json({ success: true, user }, { status: 200 });
  } catch (error: any) {
    console.error('Login error:', error);
    return NextResponse.json({ error: 'Internal server error processing login' }, { status: 500 });
  }
}
