import { NextResponse } from 'next/server';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

export async function POST(request: Request) {
  try {
    const { name, email, feedbackType, message } = await request.json();

    if (!email || !message || !feedbackType) {
       return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Ensure table exists
    await pool.query(`
      CREATE TABLE IF NOT EXISTS project_feedback (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255),
        email VARCHAR(255) NOT NULL,
        feedback_type VARCHAR(100) NOT NULL,
        message TEXT NOT NULL,
        code_snippet TEXT,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Insert feedback
    await pool.query(
      'INSERT INTO project_feedback (name, email, feedback_type, message) VALUES ($1, $2, $3, $4)',
      [name || 'Anonymous', email, feedbackType, message]
    );

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error: any) {
    console.error('Feedback insertion error:', error);
    return NextResponse.json(
      { error: 'Internal server error processing feedback' },
      { status: 500 }
    );
  }
}
