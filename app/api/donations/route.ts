import { NextResponse } from 'next/server';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL?.replace('?sslmode=require', ''),
  ssl: {
    rejectUnauthorized: false
  }
});

// Initialize DB schema for donations if it doesn't exist
async function initializeDB() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS project_donations (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255),
      email VARCHAR(255),
      amount FLOAT NOT NULL,
      currency VARCHAR(10) NOT NULL,
      type VARCHAR(50) NOT NULL,
      status VARCHAR(50) NOT NULL,
      order_id VARCHAR(255),
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    );
  `);
}

export async function GET() {
  try {
    await initializeDB();
    
    // Fetch total raised amount in INR
    // For simplicity, we assume 1 USD = 83 INR if we need to convert, 
    // but we can just sum them up separately or do a basic conversion.
    const result = await pool.query(`
      SELECT 
        SUM(CASE WHEN currency = 'INR' THEN amount ELSE 0 END) as total_inr,
        SUM(CASE WHEN currency = 'USD' THEN amount ELSE 0 END) as total_usd
      FROM project_donations
      WHERE status = 'completed'
    `);
    
    const totals = result.rows[0];
    const total_inr = parseFloat(totals.total_inr || '0');
    const total_usd = parseFloat(totals.total_usd || '0');
    
    // Rough conversion to display a single grand total in INR for the UI
    const grand_total_inr = total_inr + (total_usd * 83);

    return NextResponse.json({ 
      success: true, 
      total_inr, 
      total_usd,
      grand_total_inr
    }, { status: 200 });
  } catch (error: any) {
    console.error('Fetch donations error:', error);
    return NextResponse.json(
      { error: 'Internal server error processing donations' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    await initializeDB();
    const { name, email, amount, currency, type, order_id, status } = await request.json();

    if (!amount || !currency || !type || !status) {
       return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const result = await pool.query(
      'INSERT INTO project_donations (name, email, amount, currency, type, order_id, status) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
      [name, email, amount, currency, type, order_id, status]
    );

    return NextResponse.json({ success: true, donation: result.rows[0] }, { status: 201 });
  } catch (error: any) {
    console.error('Donation insertion error:', error);
    return NextResponse.json(
      { error: 'Internal server error processing donation' },
      { status: 500 }
    );
  }
}
