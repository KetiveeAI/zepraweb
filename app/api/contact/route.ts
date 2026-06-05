import { NextResponse } from 'next/server';
import { sendEmail } from '@/app/lib/mail';

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const { name, email, type, message } = data;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required' },
        { status: 400 }
      );
    }

    const htmlContent = `
      <h2>New Contact Request</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Type:</strong> ${type || 'General'}</p>
      <br/>
      <p><strong>Message:</strong></p>
      <p style="white-space: pre-wrap;">${message}</p>
    `;

    // Ensure we have a destination email or a sensible fallback
    const targetEmail = process.env.CONTACT_EMAIL || process.env.SMTP_USER || 'info@ketivee.com';

    await sendEmail({
      to: targetEmail,
      subject: `New Zepra Contact: ${type || 'General'} from ${name}`,
      html: htmlContent,
      fromName: 'Zepra Web Contact',
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error in contact form API:', error);
    return NextResponse.json(
      { error: 'Internal server error while sending email' },
      { status: 500 }
    );
  }
}
