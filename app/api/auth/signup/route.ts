import { NextResponse } from 'next/server';
import { query, initializeDB } from '@/app/lib/db';
import bcrypt from 'bcryptjs';
import { setSession } from '@/app/lib/auth';

export async function POST(request: Request) {
  try {
    await initializeDB();
    const { email, password, name } = await request.json();

    if (!email || !password || !name) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Check if user exists
    const existingUser = await query('SELECT id FROM users WHERE email = $1', [email]);
    if (existingUser.rows.length > 0) {
      return NextResponse.json({ error: 'Email already registered' }, { status: 400 });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create avatar shortname (e.g. "John Doe" -> "JD")
    const avatar = name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2);

    // Insert user
    const result = await query(
      `INSERT INTO users (email, password, name, avatar) 
       VALUES ($1, $2, $3, $4) RETURNING id, email, name, avatar, role`,
      [email, hashedPassword, name, avatar]
    );

    const user = result.rows[0];

    // Create session
    await setSession(user);

    return NextResponse.json({ success: true, user }, { status: 201 });
  } catch (error: any) {
    console.error('Signup error trace:', error);
    if (error.stack) console.error(error.stack);
    return NextResponse.json({ error: 'Internal server error processing signup' }, { status: 500 });
  }
}
