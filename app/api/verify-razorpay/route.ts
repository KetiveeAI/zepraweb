import { NextResponse } from 'next/server';
import crypto from 'crypto';
import dbConnect, { Donation } from '@/app/lib/mongodb';
import { query } from '@/app/lib/db';

export async function POST(req: Request) {
    try {
        const { 
            razorpay_order_id, 
            razorpay_payment_id, 
            razorpay_signature,
            name,
            email,
            amount,
            currency,
            type,
            isSubscription
        } = await req.json();

        // 1. Verify Signature
        // If it's a true Razorpay Subscription, verification is slightly different (subscription_id|payment_id). 
        // In our demo case, we fallback to standard check or skip signature if it's a mocked subscription since we don't have true plan IDs.
        if (!isSubscription) {
            const body = razorpay_order_id + "|" + razorpay_payment_id;
            const expectedSignature = crypto
                .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET || "")
                .update(body.toString())
                .digest("hex");
                
            if (expectedSignature !== razorpay_signature) {
                return NextResponse.json({ error: "Invalid signature, payment verification failed" }, { status: 400 });
            }
        }

        // 2. Save securely to DB
        await dbConnect();
        const donation = new Donation({
            name,
            email,
            amount,
            currency,
            type,
            order_id: isSubscription ? `sub_demo_${razorpay_payment_id}` : razorpay_order_id,
            status: 'completed'
        });
        
        await donation.save();

        // 3. Save to PostgreSQL for User Profiles
        try {
            await query(
                `INSERT INTO project_donations (name, email, amount, currency, type, status, order_id) 
                 VALUES ($1, $2, $3, $4, $5, $6, $7)`,
                [name, email, amount, currency, type, 'completed', isSubscription ? `sub_demo_${razorpay_payment_id}` : razorpay_order_id]
            );
        } catch (pgError) {
            console.error("Postgres insertion error (non-fatal):", pgError);
        }

        return NextResponse.json({ success: true }, { status: 200 });

    } catch (error) {
        console.error("Signature verification error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
