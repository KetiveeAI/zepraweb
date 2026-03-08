import { NextResponse } from 'next/server';
import { Pool } from 'pg';

// Initialize PostgreSQL connection pool using environment variable
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false // Required for many external Postgres providers over SSL
  }
});

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Invalid email address provided.' },
        { status: 400 }
      );
    }

    // Ensure table exists (in a real app, use migrations, but this ensures functionality)
    await pool.query(`
      CREATE TABLE IF NOT EXISTS community_subscriptions (
        id SERIAL PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        subscribed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Insert the email
    await pool.query(
      'INSERT INTO community_subscriptions (email) VALUES ($1) ON CONFLICT (email) DO NOTHING',
      [email]
    );

    return NextResponse.json(
      { message: 'Successfully subscribed to the Zepra community.' },
      { status: 200 }
    );

  } catch (error) {
    console.error('Subscription error:', error);
    return NextResponse.json(
      { error: 'Internal server error processing subscription.' },
      { status: 500 }
    );
  }
}
