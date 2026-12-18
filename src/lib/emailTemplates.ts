export type ContactPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
  sentAt: string;
  siteUrl: string;
};

/**
 * Emails in the site's own look: warm paper, ink type, one cobalt accent.
 * Table layout, inline styles and solid hex colours so Gmail and Outlook render them the same.
 */
const C = {
  page: '#F4F2ED',
  card: '#FBFAF7',
  panel: '#EFECE5',
  line: '#DAD6CC',
  ink: '#111113',
  body: '#3A3A3F',
  mute: '#6B6A70',
  accent: '#2D4BFF',
  ok: '#148A4C',
} as const;

const SANS = "'IBM Plex Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif";
const DISPLAY = "'Bricolage Grotesque','IBM Plex Sans',-apple-system,'Segoe UI',Helvetica,Arial,sans-serif";
const MONO = "'IBM Plex Mono',SFMono-Regular,Menlo,Consolas,monospace";

function esc(value: string) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
const multiline = (v: string) => esc(v).replace(/\r?\n/g, '<br />');
const firstName = (n: string) => n.trim().split(/\s+/)[0] || 'there';
const base = (u: string) => u.replace(/\/$/, '');
const host = (u: string) => base(u).replace(/^https?:\/\//, '');

function label(text: string, color: string = C.mute) {
  return `<p style="margin:0 0 8px 0;font-family:${MONO};font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:${color};">${esc(text)}</p>`;
}

function shell(opts: { preheader: string; title: string; status: string; body: string; footer: string; siteUrl: string }) {
  const site = base(opts.siteUrl);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${esc(opts.title)}</title>
<style>
  @media (max-width: 620px) { .px { padding-left: 22px !important; padding-right: 22px !important; } .h1 { font-size: 30px !important; } }
</style>
</head>
<body style="margin:0;padding:0;background:${C.page};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${C.page};">${esc(opts.preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.page}" style="background:${C.page};">
  <tr><td align="center" style="padding:28px 12px 36px;">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;">
      <tr><td class="px" style="padding:4px 36px 18px 36px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
          <td valign="middle">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
              <td valign="middle" bgcolor="${C.ink}" style="background:${C.ink};border-radius:7px;width:30px;height:30px;text-align:center;font-family:${DISPLAY};font-size:12px;font-weight:700;color:${C.page};">AR</td>
              <td valign="middle" style="padding-left:10px;font-family:${DISPLAY};font-size:17px;font-weight:600;letter-spacing:-0.02em;color:${C.ink};">Abdul Rehman</td>
            </tr></table>
          </td>
          <td align="right" valign="middle" style="font-family:${MONO};font-size:11px;color:${C.mute};"><span style="color:${C.ok};">&#9679;</span>&nbsp; ${esc(opts.status)}</td>
        </tr></table>
      </td></tr>
      <tr><td bgcolor="${C.card}" style="background:${C.card};border:1px solid ${C.line};border-top:2px solid ${C.ink};border-radius:8px;">
        ${opts.body}
      </td></tr>
      <tr><td class="px" style="padding:22px 36px 0 36px;font-family:${SANS};font-size:12.5px;line-height:1.7;color:${C.mute};">
        ${opts.footer}<br>
        <a href="${site}" style="color:${C.mute};text-decoration:underline;">${esc(host(site))}</a> &middot; Islamabad, Pakistan
      </td></tr>
    </table>
  </td></tr>
</table>
</body>
</html>`;
}

/** Email you receive when someone submits the contact form. Reply goes straight to the sender. */
export function buildOwnerNotificationEmail(p: ContactPayload) {
  const subject = `New message · ${p.subject} · ${p.name}`.slice(0, 180);
  const body = `
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
    <tr><td class="px" style="padding:32px 36px 6px 36px;">
      ${label('New ticket from your portfolio', C.accent)}
      <h1 class="h1" style="margin:0;font-family:${DISPLAY};font-size:34px;line-height:1.05;font-weight:600;letter-spacing:-0.035em;color:${C.ink};">${esc(p.name)}</h1>
      <p style="margin:10px 0 0 0;font-family:${MONO};font-size:13px;color:${C.body};"><a href="mailto:${esc(p.email)}" style="color:${C.accent};text-decoration:none;">${esc(p.email)}</a> &middot; ${esc(p.subject)}</p>
    </td></tr>
    <tr><td class="px" style="padding:22px 36px 8px 36px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.panel}" style="background:${C.panel};border:1px solid ${C.line};border-radius:6px;">
        <tr><td style="padding:20px 22px;font-family:${SANS};font-size:15.5px;line-height:1.65;color:${C.ink};">${multiline(p.message)}</td></tr>
      </table>
    </td></tr>
    <tr><td class="px" style="padding:18px 36px 32px 36px;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
        <td bgcolor="${C.ink}" style="background:${C.ink};border-radius:999px;">
          <a href="mailto:${esc(p.email)}?subject=${encodeURIComponent('Re: ' + p.subject)}" style="display:inline-block;padding:12px 20px;font-family:${SANS};font-size:14px;font-weight:600;color:${C.page};text-decoration:none;">Reply to ${esc(firstName(p.name))} &rarr;</a>
        </td>
        <td style="padding-left:16px;font-family:${MONO};font-size:12px;color:${C.mute};">${esc(p.sentAt)} PKT</td>
      </tr></table>
    </td></tr>
  </table>`;

  const html = shell({
    preheader: `${p.name} (${p.email}): ${p.message.slice(0, 90)}`,
    title: subject,
    status: 'new message',
    body,
    footer: 'Sent by the contact form on your portfolio. Hitting reply answers the sender directly.',
    siteUrl: p.siteUrl,
  });
  const text = [
    'New message from your portfolio',
    '',
    `From:    ${p.name} <${p.email}>`,
    `Topic:   ${p.subject}`,
    `Sent:    ${p.sentAt} PKT`,
    '',
    p.message,
    '',
    'Reply to this email to answer the sender directly.',
  ].join('\n');
  return { subject, html, text };
}

/** Automatic confirmation sent to the person who used the contact form. */
export function buildSenderConfirmationEmail(p: ContactPayload) {
  const site = base(p.siteUrl);
  const name = firstName(p.name);
  const subject = 'Thanks, your message reached me | Abdul Rehman';
  const steps: [string, string, string][] = [
    ['01', 'I read it myself', 'No assistant and no filter. Your note comes straight to my inbox.'],
    ['02', 'You get a real reply', 'Usually within one working day, Islamabad time (UTC+5).'],
    ['03', 'We take it from there', 'A short call if it helps, then clear next steps.'],
  ];
  const stepsHtml = steps
    .map(
      ([n, t, b], i) => `
      <tr>
        <td valign="top" width="42" style="padding:${i ? '16px' : '0'} 0 0 0;font-family:${MONO};font-size:12px;color:${C.accent};">${n}</td>
        <td valign="top" style="padding:${i ? '16px' : '0'} 0 0 0;">
          <p style="margin:0;font-family:${SANS};font-size:15.5px;font-weight:600;color:${C.ink};">${esc(t)}</p>
          <p style="margin:4px 0 0 0;font-family:${SANS};font-size:14px;line-height:1.6;color:${C.body};">${esc(b)}</p>
        </td>
      </tr>`,
    )
    .join('');

  const body = `
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
    <tr><td class="px" style="padding:34px 36px 4px 36px;">
      ${label('Message received', C.ok)}
      <h1 class="h1" style="margin:0;font-family:${DISPLAY};font-size:36px;line-height:1.05;font-weight:600;letter-spacing:-0.035em;color:${C.ink};">Thanks, ${esc(name)}.<br><span style="color:${C.mute};">I have your message.</span></h1>
      <p style="margin:16px 0 0 0;font-family:${SANS};font-size:16px;line-height:1.65;color:${C.body};">This is an automatic confirmation that your note reached me. You do not need to send it again. I will reply personally from this address.</p>
    </td></tr>
    <tr><td class="px" style="padding:24px 36px 6px 36px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.panel}" style="background:${C.panel};border:1px solid ${C.line};border-radius:6px;">
        <tr><td style="padding:18px 22px;">
          ${label('Your message · ' + p.subject)}
          <p style="margin:0;font-family:${SANS};font-size:15px;line-height:1.65;color:${C.ink};">${multiline(p.message.length > 700 ? p.message.slice(0, 699).trimEnd() + '…' : p.message)}</p>
        </td></tr>
      </table>
    </td></tr>
    <tr><td class="px" style="padding:26px 36px 4px 36px;">
      ${label('What happens next')}
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${stepsHtml}</table>
    </td></tr>
    <tr><td class="px" style="padding:28px 36px 34px 36px;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
        <td bgcolor="${C.ink}" style="background:${C.ink};border-radius:999px;">
          <a href="${site}/Abdul_Rehman_Resume.pdf" style="display:inline-block;padding:12px 20px;font-family:${SANS};font-size:14px;font-weight:600;color:${C.page};text-decoration:none;">Download my resume &rarr;</a>
        </td>
        <td style="padding-left:16px;"><a href="${site}/#releases" style="font-family:${SANS};font-size:14px;color:${C.ink};text-decoration:underline;">See my experience</a></td>
      </tr></table>
    </td></tr>
  </table>`;

  const html = shell({
    preheader: `Thanks, ${name}. Your message reached me and I will reply personally, usually within one working day.`,
    title: subject,
    status: 'received',
    body,
    footer: 'You received this because you used the contact form on my portfolio. Your address is only used to reply to you.',
    siteUrl: p.siteUrl,
  });
  const text = [
    `Thanks, ${name}. I have your message.`,
    '',
    'This is an automatic confirmation that your note reached me. You do not need to send it again. I will reply personally from this address, usually within one working day (Islamabad time, UTC+5).',
    '',
    `Your message (${p.subject}):`,
    p.message,
    '',
    `Resume: ${site}/Abdul_Rehman_Resume.pdf`,
    `Portfolio: ${site}`,
    '',
    'Abdul Rehman',
    'Senior DevOps & DevSecOps Engineer',
  ].join('\n');
  return { subject, html, text };
}
