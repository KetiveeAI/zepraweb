import { NextResponse } from 'next/server';
import dbConnect, { Donation } from '@/app/lib/mongodb';

export async function GET() {
  try {
    await dbConnect();
    
    // Fetch total raised amount in INR and USD
    const donations = await Donation.find({ status: 'completed' }, { amount: 1, currency: 1 });
    
    let total_inr = 0;
    let total_usd = 0;
    
    for (const d of donations) {
      if (d.currency === 'INR') {
        total_inr += d.amount;
      } else if (d.currency === 'USD') {
        total_usd += d.amount;
      }
    }
    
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
  return NextResponse.json({ error: 'Direct POST to donations is disabled for security reasons. Please use secure checkout gateways.' }, { status: 405 });
}
