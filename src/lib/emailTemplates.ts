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

/** Email you receive when someone submits the contact form */
export function buildOwnerNotificationEmail(payload: ContactPayload) {
  const { name, email, subject, message, sentAt, siteUrl } = payload;
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const replyHref = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(`Re: ${subject}`)}`;

  const text = [
    'NEW PORTFOLIO INQUIRY',
    '=====================',
    '',
    `From: ${name} <${email}>`,
    `Subject: ${subject}`,
    `Received: ${sentAt}`,
    `Source: ${siteUrl}/contact`,
    '',
    'MESSAGE',
    '-------',
    message,
    '',
    '—',
    'Reply directly to this email to respond to the sender.',
    `Or open: ${email}`,
  ].join('\n');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>New inquiry from ${safeName}</title>
</head>
<body style="margin:0;padding:0;background:#0b0b0b;font-family:Arial,Helvetica,sans-serif;color:#e5e5e5;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#0b0b0b;padding:28px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background:#121212;border:1px solid #2a2a2a;border-radius:14px;overflow:hidden;">
          <tr>
            <td style="background:linear-gradient(135deg,#7f1d1d,#dc2626);padding:22px 28px;">
              <p style="margin:0;font-size:12px;letter-spacing:0.16em;text-transform:uppercase;color:#fecaca;font-weight:700;">Portfolio Contact</p>
              <h1 style="margin:8px 0 0;font-size:22px;line-height:1.3;color:#ffffff;">New inquiry received</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:26px 28px 8px;">
              <p style="margin:0 0 18px;font-size:15px;line-height:1.6;color:#d4d4d4;">
                Someone contacted you through <a href="${escapeHtml(siteUrl)}" style="color:#f87171;text-decoration:none;">abdulrehman.cz</a>.
              </p>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#1a1a1a;border:1px solid #2f2f2f;border-radius:10px;">
                <tr>
                  <td style="padding:16px 18px;border-bottom:1px solid #2f2f2f;">
                    <p style="margin:0;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#a3a3a3;">Sender name</p>
                    <p style="margin:6px 0 0;font-size:16px;font-weight:700;color:#ffffff;">${safeName}</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding:16px 18px;border-bottom:1px solid #2f2f2f;">
                    <p style="margin:0;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#a3a3a3;">Sender email</p>
                    <p style="margin:6px 0 0;font-size:15px;">
                      <a href="mailto:${safeEmail}" style="color:#f87171;text-decoration:none;">${safeEmail}</a>
                    </p>
                  </td>
                </tr>
                <tr>
                  <td style="padding:16px 18px;border-bottom:1px solid #2f2f2f;">
                    <p style="margin:0;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#a3a3a3;">Subject</p>
                    <p style="margin:6px 0 0;font-size:15px;color:#f5f5f5;">${safeSubject}</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding:16px 18px;">
                    <p style="margin:0;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#a3a3a3;">Received</p>
                    <p style="margin:6px 0 0;font-size:14px;color:#d4d4d4;">${escapeHtml(sentAt)}</p>
                  </td>
                </tr>
              </table>

              <p style="margin:22px 0 10px;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#a3a3a3;font-weight:700;">Message</p>
              <div style="background:#1a1a1a;border:1px solid #2f2f2f;border-radius:10px;padding:16px 18px;font-size:15px;line-height:1.7;color:#ececec;">
                ${formatMessageHtml(message)}
              </div>

              <table role="presentation" cellspacing="0" cellpadding="0" style="margin:24px 0 8px;">
                <tr>
                  <td style="border-radius:999px;background:#dc2626;">
                    <a href="${replyHref}" style="display:inline-block;padding:12px 22px;font-size:14px;font-weight:700;color:#ffffff;text-decoration:none;">
                      Reply to ${safeName}
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:18px 28px 24px;border-top:1px solid #2a2a2a;">
              <p style="margin:0;font-size:12px;line-height:1.6;color:#8a8a8a;">
                Tip: hit <strong style="color:#cfcfcf;">Reply</strong> in your inbox — replies go directly to
                <span style="color:#f87171;">${safeEmail}</span>.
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
    subject: `New inquiry from ${name} — ${subject}`,
    text,
    html,
  };
}

/** Professional auto-reply sent back to the person who submitted the form */
export function buildSenderConfirmationEmail(payload: ContactPayload) {
  const { name, siteUrl } = payload;
  const firstName = escapeHtml(name.split(/\s+/)[0] || name);
  const phoneDisplay = '+92 303 9692131';
  const phoneHref = 'tel:+923039692131';
  const emailAddress = 'abdulrehman.devops@gmail.com';

  const text = [
    `Hi ${name.split(/\s+/)[0] || name},`,
    '',
    'Thank you for reaching out. I have received your message and will review it shortly.',
    '',
    'I appreciate you taking the time to contact me. If your inquiry is time-sensitive, feel free to reply to this email or call/WhatsApp me directly.',
    '',
    'Best regards,',
    'Abdul Rehman',
    'Senior DevSecOps Engineer',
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
  <title>Thank you for your message</title>
</head>
<body style="margin:0;padding:0;background:#f4f4f5;font-family:Arial,Helvetica,sans-serif;color:#18181b;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f4f4f5;padding:32px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background:#ffffff;border:1px solid #e4e4e7;border-radius:12px;overflow:hidden;">
          <tr>
            <td style="background:#111111;padding:22px 28px;">
              <p style="margin:0;font-size:13px;letter-spacing:0.08em;text-transform:uppercase;color:#f87171;font-weight:700;">Abdul Rehman</p>
              <p style="margin:6px 0 0;font-size:14px;color:#a1a1aa;">Senior DevSecOps Engineer</p>
            </td>
          </tr>
          <tr>
            <td style="padding:28px;">
              <p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:#18181b;">
                Hi <strong>${firstName}</strong>,
              </p>
              <p style="margin:0 0 14px;font-size:15px;line-height:1.7;color:#3f3f46;">
                Thank you for reaching out. I have received your message and will review it carefully.
              </p>
              <p style="margin:0 0 14px;font-size:15px;line-height:1.7;color:#3f3f46;">
                I will get back to you as soon as possible. If your request is urgent, you can reply to this email or contact me directly using the details below.
              </p>
              <p style="margin:0 0 22px;font-size:15px;line-height:1.7;color:#3f3f46;">
                Looking forward to connecting with you.
              </p>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#fafafa;border:1px solid #e4e4e7;border-radius:10px;">
                <tr>
                  <td style="padding:16px 18px;">
                    <p style="margin:0 0 10px;font-size:14px;font-weight:700;color:#18181b;">Abdul Rehman</p>
                    <p style="margin:0 0 12px;font-size:13px;color:#71717a;">Senior DevSecOps Engineer · Cloud · Kubernetes · Security</p>
                    <p style="margin:0;font-size:13px;line-height:1.8;color:#3f3f46;">
                      Email:
                      <a href="mailto:${emailAddress}" style="color:#dc2626;text-decoration:none;">${emailAddress}</a><br />
                      Phone / WhatsApp:
                      <a href="${phoneHref}" style="color:#dc2626;text-decoration:none;">${phoneDisplay}</a><br />
                      Website:
                      <a href="${escapeHtml(siteUrl)}" style="color:#dc2626;text-decoration:none;">www.abdulrehman.cz</a><br />
                      LinkedIn:
                      <a href="https://www.linkedin.com/in/abdul-rehman-a197a32b5/" style="color:#dc2626;text-decoration:none;">View profile</a>
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 28px 22px;border-top:1px solid #f4f4f5;">
              <p style="margin:0;font-size:12px;line-height:1.6;color:#a1a1aa;">
                Best regards,<br />
                <strong style="color:#52525b;">Abdul Rehman</strong>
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
    subject: `Thank you for your message — Abdul Rehman`,
    text,
    html,
  };
}
