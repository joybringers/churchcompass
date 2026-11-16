import { NextResponse } from 'next/server';
import { Resend } from 'resend';

export async function POST(req) {
  const { key, to, subject, body } = await req.json();

  if (!key || key !== process.env.ELMORIL_ADMIN_KEY) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  if (!to?.length || !subject || !body) {
    return NextResponse.json({ error: 'to, subject and body are required' }, { status: 400 });
  }
  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json({ error: 'RESEND_API_KEY not configured' }, { status: 503 });
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const from = process.env.RESEND_FROM_EMAIL || 'ChurchCompass <hello@churchcompass.app>';

  try {
    // Send individually to each recipient (avoids leaking emails in To: header)
    const results = await Promise.all(
      to.map(email =>
        resend.emails.send({ from, to: [email], subject, text: body })
      )
    );
    return NextResponse.json({ ok: true, sent: results.length });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
