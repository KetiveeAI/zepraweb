import { NextResponse } from 'next/server';
import Razorpay from 'razorpay';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL?.replace('?sslmode=require', ''),
  ssl: {
    rejectUnauthorized: false
  }
});

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || '',
  key_secret: process.env.RAZORPAY_KEY_SECRET || '',
});

export async function POST(request: Request) {
  try {
    const { subscription_id } = await request.json();

    if (!subscription_id) {
       return NextResponse.json({ error: 'Missing subscription_id' }, { status: 400 });
    }

    // Cancel the subscription immediately through Razorpay API
    const result = await razorpay.subscriptions.cancel(subscription_id, false);

    // If successful, update our own DB (assuming we store the sub_id in order_id column for now)
    await pool.query(
        "UPDATE project_donations SET status = 'cancelled' WHERE order_id = $1", 
        [subscription_id]
    );

    return NextResponse.json({ success: true, result }, { status: 200 });

  } catch (error: any) {
    console.error('Subscription cancellation error:', error);
    return NextResponse.json(
      { error: error?.error?.description || 'Internal server error canceling subscription' },
      { status: 500 }
    );
  }
}
