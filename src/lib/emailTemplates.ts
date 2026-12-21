export type ContactPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
  sentAt: string;
  siteUrl: string;
};

/**
 * Emails in the portfolio's own look: black, white and one red accent.
 * Table layout, inline styles and solid hex colours so Gmail, Outlook and Apple Mail render them the same.
 */
const C = {
  page: '#0B0909',
  card: '#141010',
  panel: '#1C1616',
  line: '#2C2424',
  white: '#F4F1F0',
  body: '#CFC8C6',
  mute: '#A59F9D',
  red: '#EF1D1D',
  ok: '#25D366',
} as const;

const SANS = "Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif";
const DISPLAY = "Sora,Inter,-apple-system,'Segoe UI',Helvetica,Arial,sans-serif";
const MONO = "'JetBrains Mono',SFMono-Regular,Menlo,Consolas,monospace";

function esc(value: string) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
const multiline = (v: string) => esc(v).replace(/\r?\n/g, '<br />');
const firstName = (n: string) => n.trim().split(/\s+/)[0] || 'there';
const base = (u: string) => u.replace(/\/$/, '');
const host = (u: string) => base(u).replace(/^https?:\/\//, '');

const label = (text: string, color: string = C.mute) =>
  `<p style="margin:0 0 8px 0;font-family:${MONO};font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:${color};">${esc(text)}</p>`;

const button = (href: string, text: string) =>
  `<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="${C.red}" style="border-radius:999px;">
    <a href="${href}" style="display:inline-block;padding:13px 24px;font-family:${SANS};font-size:14px;font-weight:600;color:#FFFFFF;text-decoration:none;border-radius:999px;">${text}</a>
  </td></tr></table>`;

function shell(opts: { preheader: string; title: string; kicker: string; body: string; footer: string; siteUrl: string }) {
  const site = base(opts.siteUrl);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="color-scheme" content="dark" />
<meta name="supported-color-schemes" content="dark" />
<title>${esc(opts.title)}</title>
</head>
<body style="margin:0;padding:0;background:${C.page};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(opts.preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.page}" style="background:${C.page};">
  <tr><td align="center" style="padding:32px 14px;">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;">
      <tr><td style="padding:0 4px 18px 4px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
          <td style="vertical-align:middle;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
              <td width="34" height="34" bgcolor="${C.red}" align="center" style="width:34px;height:34px;border-radius:17px;font-family:${DISPLAY};font-size:12px;font-weight:800;color:#FFFFFF;">AR</td>
              <td style="padding-left:10px;font-family:${DISPLAY};font-size:16px;font-weight:700;color:${C.white};">Abdul Rehman</td>
            </tr></table>
          </td>
          <td align="right" style="font-family:${MONO};font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:${C.red};">${esc(opts.kicker)}</td>
        </tr></table>
      </td></tr>
      <tr><td bgcolor="${C.card}" style="background:${C.card};border:1px solid ${C.line};border-radius:20px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
          <tr><td height="4" bgcolor="${C.red}" style="height:4px;line-height:4px;font-size:0;border-radius:20px 20px 0 0;">&nbsp;</td></tr>
          <tr><td style="padding:34px 34px 32px 34px;">${opts.body}</td></tr>
        </table>
      </td></tr>
      <tr><td style="padding:22px 6px 0 6px;font-family:${SANS};font-size:12px;line-height:1.7;color:${C.mute};">
        ${opts.footer}<br />
        <a href="${site}" style="color:${C.white};text-decoration:none;">${esc(host(opts.siteUrl))}</a>
        &nbsp;&middot;&nbsp; Senior DevOps / DevSecOps / Cloud Engineer
      </td></tr>
    </table>
  </td></tr>
</table>
</body>
</html>`;
}

const quote = (p: ContactPayload) => `
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:22px;">
    <tr><td bgcolor="${C.panel}" style="background:${C.panel};border-left:3px solid ${C.red};border-radius:12px;padding:18px 20px;">
      ${label('Message · ' + p.subject)}
      <p style="margin:0;font-family:${SANS};font-size:15px;line-height:1.7;color:${C.white};">${multiline(p.message)}</p>
    </td></tr>
  </table>`;

/** Email to Abdul: who wrote, their message, one-click reply. */
export function buildOwnerNotificationEmail(p: ContactPayload) {
  const subject = `New message · ${p.subject} · ${p.name}`.slice(0, 180);
  const body = `
    ${label('New portfolio message', C.red)}
    <h1 style="margin:0;font-family:${DISPLAY};font-size:26px;line-height:1.25;font-weight:800;color:${C.white};">${esc(p.name)} wants to talk.</h1>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:20px;border-top:1px solid ${C.line};">
      ${[
        ['From', esc(p.name)],
        ['Email', `<a href="mailto:${esc(p.email)}" style="color:${C.red};text-decoration:none;">${esc(p.email)}</a>`],
        ['Topic', esc(p.subject)],
        ['Received', esc(p.sentAt)],
      ]
        .map(
          ([k, v]) => `<tr>
        <td width="96" style="padding:11px 0;border-bottom:1px solid ${C.line};font-family:${MONO};font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:${C.mute};">${k}</td>
        <td style="padding:11px 0;border-bottom:1px solid ${C.line};font-family:${SANS};font-size:14px;color:${C.white};">${v}</td>
      </tr>`,
        )
        .join('')}
    </table>
    ${quote(p)}
    <div style="margin-top:26px;">${button(`mailto:${esc(p.email)}?subject=${encodeURIComponent('Re: ' + p.subject)}`, `Reply to ${esc(firstName(p.name))} &rarr;`)}</div>`;
  const html = shell({
    preheader: `${p.name}: ${p.message.slice(0, 90)}`,
    title: subject,
    kicker: 'Portfolio inbox',
    body,
    footer: 'Sent from the contact form on your portfolio. Replying goes straight to the sender.',
    siteUrl: p.siteUrl,
  });
  const text = [
    `New portfolio message from ${p.name}`,
    '',
    `Email:    ${p.email}`,
    `Topic:    ${p.subject}`,
    `Received: ${p.sentAt}`,
    '',
    p.message,
  ].join('\n');
  return { subject, html, text };
}

/** Auto-reply to the visitor: confirms receipt, echoes the message, sets expectations. */
export function buildSenderConfirmationEmail(p: ContactPayload) {
  const site = base(p.siteUrl);
  const subject = 'Thanks, your message reached me | Abdul Rehman';
  const steps = [
    ['01', 'Read personally', 'I read every message myself, no assistant or ticket queue.'],
    ['02', 'Reply within one working day', 'Usually sooner. Islamabad time is UTC+5.'],
    ['03', 'Next step', 'If it is a fit, I will suggest a short call to talk through the role or the system.'],
  ];
  const body = `
    ${label('Message received', C.ok)}
    <h1 style="margin:0;font-family:${DISPLAY};font-size:28px;line-height:1.2;font-weight:800;color:${C.white};">Thanks, ${esc(firstName(p.name))}. <span style="color:${C.red};">I have your message.</span></h1>
    <p style="margin:14px 0 0 0;font-family:${SANS};font-size:15px;line-height:1.7;color:${C.body};">
      This is a quick confirmation that your message about <strong style="color:${C.white};">${esc(p.subject)}</strong> arrived safely on ${esc(p.sentAt)}.
      Here is what happens next:
    </p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:20px;">
      ${steps
        .map(
          ([n, t, d]) => `<tr><td style="padding:0 0 14px 0;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
          <td width="38" height="38" valign="middle" align="center" bgcolor="${C.panel}" style="width:38px;height:38px;border-radius:10px;font-family:${MONO};font-size:12px;font-weight:600;color:${C.red};">${n}</td>
          <td style="padding-left:14px;font-family:${SANS};font-size:14px;line-height:1.55;color:${C.body};"><strong style="color:${C.white};">${t}</strong><br />${d}</td>
        </tr></table>
      </td></tr>`,
        )
        .join('')}
    </table>
    ${quote(p)}
    <p style="margin:24px 0 18px 0;font-family:${SANS};font-size:14px;line-height:1.7;color:${C.body};">
      Need to add something? Just reply to this email. In the meantime, you can see my work and experience on my portfolio.
    </p>
    ${button(`${site}/#work`, 'View my work &rarr;')}
    <p style="margin:28px 0 0 0;font-family:${SANS};font-size:14px;line-height:1.6;color:${C.white};">
      Abdul Rehman<br />
      <span style="color:${C.mute};">Senior DevOps / DevSecOps / Cloud Engineer</span>
    </p>`;
  const html = shell({
    preheader: `Thanks ${firstName(p.name)}, your message arrived. I usually reply within one working day.`,
    title: subject,
    kicker: 'Confirmation',
    body,
    footer: 'You are receiving this because you sent a message through the contact form. No further emails will be sent unless I reply.',
    siteUrl: p.siteUrl,
  });
  const text = [
    `Thanks, ${firstName(p.name)}. I have your message.`,
    '',
    `Your message about "${p.subject}" arrived on ${p.sentAt}.`,
    'I read every message personally and usually reply within one working day (Islamabad, UTC+5).',
    '',
    'Your message:',
    p.message,
    '',
    'Need to add something? Just reply to this email.',
    `Portfolio: ${site}`,
    '',
    'Abdul Rehman',
    'Senior DevOps / DevSecOps / Cloud Engineer',
  ].join('\n');
  return { subject, html, text };
}
