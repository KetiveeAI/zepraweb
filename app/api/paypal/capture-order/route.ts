import { NextResponse } from 'next/server';
import dbConnect, { Donation } from '@/app/lib/mongodb';
import { query } from '@/app/lib/db';

const PAYPAL_CLIENT_ID = process.env.CLIENT_ID || process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;
const PAYPAL_SECRET_KEY = process.env.PAYPAL_SECRET_KEY;
const base = "https://api-m.paypal.com";

async function generateAccessToken() {
    try {
        if (!PAYPAL_CLIENT_ID || !PAYPAL_SECRET_KEY) {
            throw new Error("MISSING_API_CREDENTIALS");
        }
        const auth = Buffer.from(
            PAYPAL_CLIENT_ID + ":" + PAYPAL_SECRET_KEY,
        ).toString("base64");
        const response = await fetch(`${base}/v1/oauth2/token`, {
            method: "POST",
            body: "grant_type=client_credentials",
            headers: {
                Authorization: `Basic ${auth}`,
            },
        });

        const data = await response.json();
        return data.access_token;
    } catch (error) {
        console.error("Failed to generate Access Token:", error);
    }
}

export async function POST(req: Request) {
    try {
        const { orderID, name, email, amount, currency, type } = await req.json();

        const accessToken = await generateAccessToken();
        const url = `${base}/v2/checkout/orders/${orderID}/capture`;

        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${accessToken}`,
            },
        });

        const data = await response.json();
        
        // Securely save to DB upon successful capture
        if (data.status === "COMPLETED") {
            await dbConnect();
            const donation = new Donation({
                name,
                email,
                amount,
                currency,
                type,
                order_id: data.id,
                status: 'completed'
            });
            await donation.save();
            
            try {
                await query(
                    `INSERT INTO project_donations (name, email, amount, currency, type, status, order_id) 
                     VALUES ($1, $2, $3, $4, $5, $6, $7)`,
                    [name, email, amount, currency, type, 'completed', data.id]
                );
            } catch (pgError) {
                console.error("Postgres insertion error (non-fatal):", pgError);
            }
        }

        return NextResponse.json(data);
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Failed to capture order" }, { status: 500 });
    }
}
