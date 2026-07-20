import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import {
  buildOwnerNotificationEmail,
  buildSenderConfirmationEmail,
} from '@/lib/emailTemplates';

export const runtime = 'nodejs';

const COOLDOWN_MS = 2 * 60 * 1000;
const SITE_URL = process.env.SITE_URL || 'https://www.abdulrehman.cz';
const recentSends = new Map<string, number>();

function getClientKey(req: NextRequest) {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0]?.trim() || 'unknown';
  return req.headers.get('x-real-ip') || 'unknown';
}

function cleanRecentSends(now: number) {
  for (const [key, ts] of recentSends.entries()) {
    if (now - ts > COOLDOWN_MS) recentSends.delete(key);
  }
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function formatSentAt() {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Karachi',
    dateStyle: 'full',
    timeStyle: 'short',
  }).format(new Date());
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = String(body?.name || '').trim();
    const email = String(body?.email || '').trim();
    const subject = String(body?.subject || 'Portfolio contact').trim() || 'Portfolio contact';
    const message = String(body?.message || '').trim();

    if (!name || name.length > 120) {
      return NextResponse.json({ error: 'Please enter a valid name.' }, { status: 400 });
    }
    if (!email || !isValidEmail(email) || email.length > 180) {
      return NextResponse.json({ error: 'Please enter a valid email.' }, { status: 400 });
    }
    if (!message || message.length < 5 || message.length > 5000) {
      return NextResponse.json({ error: 'Please enter a message (5–5000 characters).' }, { status: 400 });
    }
    if (subject.length > 180) {
      return NextResponse.json({ error: 'Subject is too long.' }, { status: 400 });
    }

    const now = Date.now();
    cleanRecentSends(now);
    const clientKey = getClientKey(req);
    const lastSent = recentSends.get(clientKey);
    if (lastSent && now - lastSent < COOLDOWN_MS) {
      const waitSec = Math.ceil((COOLDOWN_MS - (now - lastSent)) / 1000);
      return NextResponse.json(
        { error: `Please wait ${waitSec}s before sending again.`, waitSeconds: waitSec },
        { status: 429 }
      );
    }

    const host = process.env.SMTP_HOST;
    const port = Number(process.env.SMTP_PORT || 587);
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;
    const to = process.env.CONTACT_TO || user;

    if (!host || !user || !pass || !to) {
      return NextResponse.json(
        { error: 'Email is not configured on the server yet.' },
        { status: 503 }
      );
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });

    const payload = {
      name,
      email,
      subject,
      message,
      sentAt: formatSentAt(),
      siteUrl: SITE_URL,
    };

    const ownerMail = buildOwnerNotificationEmail(payload);
    const confirmMail = buildSenderConfirmationEmail(payload);
    const safeFromName = name.replace(/[<>"]/g, '').slice(0, 80);

    // 1) Professional inquiry to you (Reply goes to the visitor)
    await transporter.sendMail({
      from: {
        name: `${safeFromName} via Portfolio`,
        address: user,
      },
      to,
      replyTo: {
        name: safeFromName,
        address: email,
      },
      subject: ownerMail.subject,
      text: ownerMail.text,
      html: ownerMail.html,
      headers: {
        'X-Portfolio-Form': 'abdulrehman.cz/contact',
        'X-Sender-Email': email,
      },
    });

    // 2) Confirmation to the visitor
    try {
      await transporter.sendMail({
        from: {
          name: 'Abdul Rehman',
          address: user,
        },
        to: email,
        replyTo: {
          name: 'Abdul Rehman',
          address: to,
        },
        subject: confirmMail.subject,
        text: confirmMail.text,
        html: confirmMail.html,
      });
    } catch (confirmError) {
      // Inquiry already delivered — don't fail the whole request if auto-reply fails
      console.error('Sender confirmation email failed:', confirmError);
    }

    recentSends.set(clientKey, now);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Contact SMTP error:', error);
    return NextResponse.json({ error: 'Failed to send message. Please try again.' }, { status: 500 });
  }
}
