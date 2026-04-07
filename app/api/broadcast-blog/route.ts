import { NextResponse } from 'next/server';
import dbConnect, { Subscription } from '@/app/lib/mongodb';
import { sendEmail } from '@/app/lib/mail';

export async function POST(request: Request) {
  try {
    // Basic authentication to ensure only internal admins trigger this
    const authHeader = request.headers.get('authorization');
    if (authHeader !== `Bearer ${process.env.KETIVEE_CLIENT_SECRET}`) {
      return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
    }

    const { blogTitle, blogUrl, blogSnippet } = await request.json();

    if (!blogTitle || !blogUrl) {
      return NextResponse.json({ error: 'Missing blogTitle or blogUrl' }, { status: 400 });
    }

    await dbConnect();
    const subscribers = await Subscription.find({});

    if (subscribers.length === 0) {
      return NextResponse.json({ message: 'No subscribers found.' }, { status: 200 });
    }

    // Email Template
    const htmlTemplate = `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eaeaea; border-radius: 8px;">
        <h2 style="color: #2563eb; margin-top: 0;">New Update from ZepraBrowser</h2>
        <p style="font-size: 16px; color: #444;">A new development blog post has just been published:</p>
        
        <h3 style="margin-top: 24px; font-size: 20px; color: #111;">${blogTitle}</h3>
        <p style="color: #666; font-size: 15px; line-height: 1.5;">${blogSnippet || ''}</p>
        
        <div style="margin-top: 30px;">
          <a href="${blogUrl}" style="display: inline-block; padding: 12px 24px; background-color: #2563eb; color: #ffffff; text-decoration: none; border-radius: 6px; font-weight: bold;">
            Read Full Article
          </a>
        </div>
        
        <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #eee; font-size: 12px; color: #888;">
          <p>You are receiving this email because you subscribed to Ketivee AI & ZepraBrowser development updates.</p>
          <p>Sent from <strong>news@ketivee.com</strong>.</p>
        </div>
      </div>
    `;

    let successCount = 0;
    
    // Process sending loops (sequential approach for avoiding rate limits on standard hostinger SMTP)
    for (const sub of subscribers) {
      if (sub.email) {
        const emailRes = await sendEmail({
          to: sub.email,
          subject: `New Zepra Post: ${blogTitle}`,
          html: htmlTemplate,
          fromName: "ZepraBrowser News",
          fromAddress: "news@ketivee.com"
        });

        if (emailRes.success) successCount++;
      }
    }

    return NextResponse.json({ 
      message: 'Blog broadcast completed successfully.',
      totalSubscribers: subscribers.length,
      successfullySentEmails: successCount
    }, { status: 200 });

  } catch (error) {
    console.error('Blog broadcast error:', error);
    return NextResponse.json(
      { error: 'Internal server error processing broadcast.' }, 
      { status: 500 }
    );
  }
}
