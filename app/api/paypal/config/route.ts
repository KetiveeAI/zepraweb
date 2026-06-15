import { NextResponse } from 'next/server';

export async function GET() {
    return NextResponse.json({
        clientId: process.env.CLIENT_ID || process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || "test"
    });
}
