import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import {
  buildOwnerNotificationEmail,
  buildSenderConfirmationEmail,
} from '@/lib/emailTemplates';

export const runtime = 'nodejs';

/** One accepted message per minute per visitor (IP and email are both checked). */
const COOLDOWN_MS = 60 * 1000;
const SITE_URL = process.env.SITE_URL || 'https://www.abdulrehman.cz';
const EMAIL_REGEX = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
const recentSends = new Map<string, number>();

function getClientKey(req: NextRequest) {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0]?.trim() || 'unknown';
  return req.headers.get('x-real-ip') || 'unknown';
}

function cleanRecentSends(now: number) {
  Array.from(recentSends.entries()).forEach(([key, ts]) => {
    if (now - ts > COOLDOWN_MS) recentSends.delete(key);
  });
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function extractEmails(text: string) {
  const matches = text.match(EMAIL_REGEX) || [];
  return Array.from(new Set(matches.map((item) => item.toLowerCase())));
}

function buildDynamicSubject(name: string, subjectInput: string, message: string) {
  const cleaned = subjectInput.trim();
  if (cleaned) return cleaned.slice(0, 180);

  const firstLine = message
    .split(/\r?\n/)
    .map((line) => line.trim())
    .find((line) => line.length > 0);

  if (firstLine) {
    const snippet = firstLine.length > 70 ? `${firstLine.slice(0, 67)}...` : firstLine;
    return `Message from ${name}: ${snippet}`.slice(0, 180);
  }

  return `Message from ${name}`;
}

function formatSentAt() {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Karachi',
    dateStyle: 'full',
    timeStyle: 'short',
  }).format(new Date());
}

export async function POST(req: NextRequest) {
  // keys reserved for the cooldown; released again if sending fails
  let reserved: string[] = [];
  try {
    const body = await req.json();
    const name = String(body?.name || '').trim();
    const emailField = String(body?.email || '').trim().toLowerCase();
    const subjectInput = String(body?.subject || '').trim();
    const message = String(body?.message || '').trim();
    // Honeypot: real visitors never see this field. Pretend success so bots learn nothing.
    if (String(body?.website || '').trim()) return NextResponse.json({ ok: true });

    if (!name || name.length > 120) {
      return NextResponse.json({ error: 'Please enter a valid name.' }, { status: 400 });
    }
    if (!message || message.length < 5 || message.length > 5000) {
      return NextResponse.json({ error: 'Please enter a message (5 to 5000 characters).' }, { status: 400 });
    }
    if (subjectInput.length > 180) {
      return NextResponse.json({ error: 'Subject is too long.' }, { status: 400 });
    }

    // Prefer form email; also pull any email written inside the message
    const emailsInMessage = extractEmails(message);
    const senderEmail = (
      (emailField && isValidEmail(emailField) && emailField) ||
      emailsInMessage.find((item) => isValidEmail(item)) ||
      ''
    ).toLowerCase();

    if (!senderEmail || !isValidEmail(senderEmail) || senderEmail.length > 180) {
      return NextResponse.json(
        { error: 'Please enter a valid email so I can reply to you.' },
        { status: 400 }
      );
    }

    const subject = buildDynamicSubject(name, subjectInput, message);

    const now = Date.now();
    cleanRecentSends(now);
    const clientKey = getClientKey(req);
    const emailKey = `email:${senderEmail}`;
    const lastSent = Math.max(recentSends.get(clientKey) || 0, recentSends.get(emailKey) || 0);
    if (lastSent && now - lastSent < COOLDOWN_MS) {
      const waitSec = Math.ceil((COOLDOWN_MS - (now - lastSent)) / 1000);
      return NextResponse.json(
        { error: `Please wait ${waitSec}s before sending again.`, waitSeconds: waitSec },
        { status: 429 }
      );
    }

    // reserve the slot now so two fast clicks cannot both send
    reserved = [clientKey, emailKey];
    reserved.forEach((k) => recentSends.set(k, now));

    const host = process.env.SMTP_HOST;
    const port = Number(process.env.SMTP_PORT || 587);
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;
    const to = process.env.CONTACT_TO || user;

    if (!host || !user || !pass || !to) {
      reserved.forEach((k) => recentSends.delete(k));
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
      email: senderEmail,
      subject,
      message,
      sentAt: formatSentAt(),
      siteUrl: SITE_URL,
    };

    const ownerMail = buildOwnerNotificationEmail(payload);
    const confirmMail = buildSenderConfirmationEmail(payload);
    const safeFromName = name.replace(/[<>"]/g, '').slice(0, 80);

    // 1) Inquiry to you — Reply goes to the visitor
    await transporter.sendMail({
      from: {
        name: `${safeFromName} via Portfolio`,
        address: user,
      },
      to,
      replyTo: {
        name: safeFromName,
        address: senderEmail,
      },
      subject: ownerMail.subject,
      text: ownerMail.text,
      html: ownerMail.html,
      headers: {
        'X-Portfolio-Form': 'abdulrehman.cz/contact',
        'X-Sender-Email': senderEmail,
      },
    });

    // 2) Auto-reply to extracted/form sender email
    let confirmationSent = false;
    try {
      await transporter.sendMail({
        from: {
          name: 'Abdul Rehman',
          address: user,
        },
        to: senderEmail,
        replyTo: {
          name: 'Abdul Rehman',
          address: to,
        },
        subject: confirmMail.subject,
        text: confirmMail.text,
        html: confirmMail.html,
        headers: {
          'X-Auto-Response-Suppress': 'OOF, AutoReply',
          'Auto-Submitted': 'auto-replied',
        },
      });
      confirmationSent = true;
    } catch (confirmError) {
      console.error('Sender confirmation email failed:', confirmError);
    }

    return NextResponse.json({ ok: true, confirmationSent, confirmationSentTo: senderEmail });
  } catch (error) {
    reserved.forEach((k) => recentSends.delete(k));
    console.error('Contact SMTP error:', error);
    return NextResponse.json({ error: 'Failed to send message. Please try again.' }, { status: 500 });
  }
}
