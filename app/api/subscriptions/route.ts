import { NextResponse } from 'next/server';
import Razorpay from 'razorpay';

// Create a subscription (Needs a registered Plan ID in Razorpay)
export async function POST(request: Request) {
  try {
    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID || '',
      key_secret: process.env.RAZORPAY_KEY_SECRET || '',
    });
    const { plan_id, total_count = 12 } = await request.json();

    if (!plan_id) {
      return NextResponse.json(
        { error: 'Invalid plan_id provided.' },
        { status: 400 }
      );
    }

    const options = {
      plan_id: plan_id,
      total_count: total_count,
      customer_notify: 1 as const,
    };

    const subscription = await razorpay.subscriptions.create(options);

    return NextResponse.json(subscription, { status: 200 });
  } catch (error: any) {
    console.error('Error creating Razorpay subscription:', error);
    // Return the actual error from Razorpay for easier debugging
    return NextResponse.json(
      { error: error?.error?.description || 'Internal server error processing subscription.' },
      { status: 500 }
    );
  }
}
