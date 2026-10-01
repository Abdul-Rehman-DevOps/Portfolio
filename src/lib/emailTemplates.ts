export type ContactPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
  sentAt: string;
  siteUrl: string;
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatMessageHtml(message: string) {
  return escapeHtml(message).replace(/\n/g, '<br />');
}

const palette = {
  canvas: '#050505',
  panel: '#0d0909',
  elevated: '#160b0b',
  border: '#3f1515',
  borderSoft: '#2a1212',
  accent: '#dc2626',
  accentSoft: '#f87171',
  text: '#f4f4f5',
  muted: '#a1a1aa',
  body: '#d4d4d8',
};

/** Email you receive when someone submits the contact form */
export function buildOwnerNotificationEmail(payload: ContactPayload) {
  const { name, email, subject, message, sentAt, siteUrl } = payload;
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const replyHref = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(`Re: ${subject}`)}`;
  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(`Re: ${subject}`)}`;

  const text = [
    `Portfolio inquiry — ${name}`,
    '',
    `From: ${name}`,
    `Email: ${email}`,
    `Subject: ${subject}`,
    `Received: ${sentAt}`,
    `Source: ${siteUrl}/contact`,
    '',
    'Message',
    '-------',
    message,
    '',
    `Reply to: ${email}`,
  ].join('\n');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Portfolio inquiry from ${safeName}</title>
</head>
<body style="margin:0;padding:0;background:${palette.canvas};font-family:Arial,Helvetica,sans-serif;color:${palette.text};">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:${palette.canvas};padding:36px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;background:${palette.panel};border:1px solid ${palette.border};border-radius:14px;overflow:hidden;">
          <tr>
            <td style="background:linear-gradient(135deg,#1a0a0a 0%,#0a0707 55%,#120808 100%);padding:26px 28px;border-bottom:1px solid ${palette.borderSoft};">
              <p style="margin:0;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:${palette.accentSoft};font-weight:700;">abdulrehman.cz · contact form</p>
              <h1 style="margin:10px 0 0;font-size:22px;line-height:1.35;color:${palette.text};font-weight:800;">New engineering inquiry from ${safeName}</h1>
              <p style="margin:8px 0 0;font-size:13px;color:${palette.muted};">DevOps / DevSecOps / Cloud — portfolio message</p>
            </td>
          </tr>

          <tr>
            <td style="padding:26px 28px 10px;">
              <p style="margin:0 0 18px;font-size:15px;line-height:1.7;color:${palette.body};">
                A visitor submitted a message through your portfolio contact form. Review the details below and reply directly to the sender.
              </p>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid ${palette.border};border-radius:12px;overflow:hidden;background:${palette.elevated};">
                <tr>
                  <td width="32%" style="padding:12px 14px;border-bottom:1px solid ${palette.borderSoft};font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:${palette.muted};font-weight:700;">Name</td>
                  <td style="padding:12px 14px;border-bottom:1px solid ${palette.borderSoft};font-size:14px;color:${palette.text};font-weight:700;">${safeName}</td>
                </tr>
                <tr>
                  <td style="padding:12px 14px;border-bottom:1px solid ${palette.borderSoft};font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:${palette.muted};font-weight:700;">Email</td>
                  <td style="padding:12px 14px;border-bottom:1px solid ${palette.borderSoft};font-size:14px;">
                    <a href="mailto:${safeEmail}" style="color:${palette.accentSoft};text-decoration:none;">${safeEmail}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 14px;border-bottom:1px solid ${palette.borderSoft};font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:${palette.muted};font-weight:700;">Subject</td>
                  <td style="padding:12px 14px;border-bottom:1px solid ${palette.borderSoft};font-size:14px;color:${palette.text};">${safeSubject}</td>
                </tr>
                <tr>
                  <td style="padding:12px 14px;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:${palette.muted};font-weight:700;">Received</td>
                  <td style="padding:12px 14px;font-size:14px;color:${palette.body};">${escapeHtml(sentAt)}</td>
                </tr>
              </table>

              <p style="margin:22px 0 10px;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:${palette.muted};font-weight:700;">Message</p>
              <div style="background:${palette.elevated};border:1px solid ${palette.border};border-radius:12px;padding:16px 18px;font-size:15px;line-height:1.75;color:${palette.body};">
                ${formatMessageHtml(message)}
              </div>

              <table role="presentation" cellspacing="0" cellpadding="0" style="margin:24px 0 8px;">
                <tr>
                  <td style="border-radius:999px;background:${palette.accent};">
                    <a href="${replyHref}" style="display:inline-block;padding:12px 22px;font-size:14px;font-weight:700;color:#ffffff;text-decoration:none;">
                      Reply to ${safeName}
                    </a>
                  </td>
                  <td width="10"></td>
                  <td style="border-radius:999px;background:#111111;border:1px solid ${palette.border};">
                    <a href="${gmailHref}" style="display:inline-block;padding:12px 22px;font-size:14px;font-weight:700;color:${palette.text};text-decoration:none;">
                      Open in Gmail
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding:8px 28px 24px;">
              <p style="margin:0;font-size:12px;line-height:1.7;color:${palette.muted};">
                Tip: use <strong style="color:${palette.body};">Reply</strong> in your inbox — it routes to
                <a href="mailto:${safeEmail}" style="color:${palette.accentSoft};text-decoration:none;">${safeEmail}</a>.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return {
    subject: `[Portfolio] ${name} — ${subject}`,
    text,
    html,
  };
}

/** Professional auto-reply sent back to the person who submitted the form */
export function buildSenderConfirmationEmail(payload: ContactPayload) {
  const { name, siteUrl, subject } = payload;
  const firstName = escapeHtml(name.split(/\s+/)[0] || name);
  const phoneDisplay = '+92 303 9692131';
  const phoneHref = 'tel:+923039692131';
  const emailAddress = 'abdulrehman.devops@gmail.com';
  const safeSubject = escapeHtml(subject);

  const text = [
    `Hi ${name.split(/\s+/)[0] || name},`,
    '',
    'Thank you for contacting me through abdulrehman.cz. I have received your message and will review it shortly.',
    '',
    `Regarding: ${subject}`,
    '',
    'If your request is time-sensitive, reply to this email or reach me by phone/WhatsApp.',
    '',
    'Regards,',
    'Abdul Rehman',
    'Senior DevOps / DevSecOps / Cloud Engineer',
    '',
    `Email: ${emailAddress}`,
    `Phone / WhatsApp: ${phoneDisplay}`,
    `Website: ${siteUrl}`,
    'LinkedIn: https://www.linkedin.com/in/abdul-rehman-a197a32b5/',
  ].join('\n');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Message received — Abdul Rehman</title>
</head>
<body style="margin:0;padding:0;background:${palette.canvas};font-family:Arial,Helvetica,sans-serif;color:${palette.text};">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:${palette.canvas};padding:36px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background:${palette.panel};border:1px solid ${palette.border};border-radius:14px;overflow:hidden;">
          <tr>
            <td style="background:linear-gradient(135deg,#1a0a0a 0%,#0a0707 55%,#120808 100%);padding:24px 28px;border-bottom:1px solid ${palette.borderSoft};">
              <p style="margin:0;font-size:13px;letter-spacing:0.12em;text-transform:uppercase;color:${palette.accentSoft};font-weight:700;">Abdul Rehman</p>
              <p style="margin:6px 0 0;font-size:14px;color:${palette.muted};">Senior DevOps / DevSecOps / Cloud Engineer</p>
            </td>
          </tr>
          <tr>
            <td style="padding:28px;">
              <p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:${palette.text};">
                Hi <strong>${firstName}</strong>,
              </p>
              <p style="margin:0 0 14px;font-size:15px;line-height:1.7;color:${palette.body};">
                Thank you for reaching out through my portfolio. Your message has been received and queued for review.
              </p>
              <p style="margin:0 0 14px;font-size:13px;line-height:1.6;color:${palette.muted};">
                Subject: <span style="color:${palette.body};">${safeSubject}</span>
              </p>
              <p style="margin:0 0 22px;font-size:15px;line-height:1.7;color:${palette.body};">
                I will respond as soon as possible. For urgent infrastructure or platform discussions, reply to this email or contact me directly using the details below.
              </p>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:${palette.elevated};border:1px solid ${palette.border};border-radius:12px;">
                <tr>
                  <td style="padding:16px 18px;">
                    <p style="margin:0 0 8px;font-size:14px;font-weight:700;color:${palette.text};">Abdul Rehman</p>
                    <p style="margin:0 0 12px;font-size:12px;letter-spacing:0.04em;color:${palette.muted};">DevOps · DevSecOps · Cloud · Kubernetes · Platform Engineering</p>
                    <p style="margin:0;font-size:13px;line-height:1.85;color:${palette.body};">
                      Email:
                      <a href="mailto:${emailAddress}" style="color:${palette.accentSoft};text-decoration:none;">${emailAddress}</a><br />
                      Phone / WhatsApp:
                      <a href="${phoneHref}" style="color:${palette.accentSoft};text-decoration:none;">${phoneDisplay}</a><br />
                      Website:
                      <a href="${escapeHtml(siteUrl)}" style="color:${palette.accentSoft};text-decoration:none;">www.abdulrehman.cz</a><br />
                      LinkedIn:
                      <a href="https://www.linkedin.com/in/abdul-rehman-a197a32b5/" style="color:${palette.accentSoft};text-decoration:none;">View profile</a>
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 28px 22px;border-top:1px solid ${palette.borderSoft};">
              <p style="margin:0;font-size:12px;line-height:1.6;color:${palette.muted};">
                Regards,<br />
                <strong style="color:${palette.body};">Abdul Rehman</strong>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return {
    subject: `Message received — Abdul Rehman | DevOps / DevSecOps`,
    text,
    html,
  };
}
