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
  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(`Re: ${subject}`)}`;

  const text = [
    `New message from ${name}`,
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
  <title>New message from ${safeName}</title>
</head>
<body style="margin:0;padding:0;background:#f4f4f5;font-family:Arial,Helvetica,sans-serif;color:#18181b;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f4f4f5;padding:32px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background:#ffffff;border:1px solid #e4e4e7;border-radius:12px;overflow:hidden;">
          <tr>
            <td style="background:#111111;padding:22px 28px;">
              <p style="margin:0;font-size:12px;letter-spacing:0.10em;text-transform:uppercase;color:#f87171;font-weight:700;">Inbox · abdulrehman.cz</p>
              <h1 style="margin:8px 0 0;font-size:22px;line-height:1.35;color:#ffffff;">New message from ${safeName}</h1>
            </td>
          </tr>

          <tr>
            <td style="padding:26px 28px 8px;">
              <p style="margin:0 0 18px;font-size:15px;line-height:1.7;color:#3f3f46;">
                You received a new inquiry through your website contact form.
              </p>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #e4e4e7;border-radius:10px;overflow:hidden;">
                <tr>
                  <td width="34%" style="padding:12px 14px;background:#fafafa;border-bottom:1px solid #e4e4e7;font-size:12px;color:#71717a;font-weight:700;">Name</td>
                  <td style="padding:12px 14px;border-bottom:1px solid #e4e4e7;font-size:14px;color:#18181b;font-weight:700;">${safeName}</td>
                </tr>
                <tr>
                  <td style="padding:12px 14px;background:#fafafa;border-bottom:1px solid #e4e4e7;font-size:12px;color:#71717a;font-weight:700;">Email</td>
                  <td style="padding:12px 14px;border-bottom:1px solid #e4e4e7;font-size:14px;">
                    <a href="mailto:${safeEmail}" style="color:#dc2626;text-decoration:none;">${safeEmail}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 14px;background:#fafafa;border-bottom:1px solid #e4e4e7;font-size:12px;color:#71717a;font-weight:700;">Subject</td>
                  <td style="padding:12px 14px;border-bottom:1px solid #e4e4e7;font-size:14px;color:#18181b;">${safeSubject}</td>
                </tr>
                <tr>
                  <td style="padding:12px 14px;background:#fafafa;font-size:12px;color:#71717a;font-weight:700;">Received</td>
                  <td style="padding:12px 14px;font-size:14px;color:#3f3f46;">${escapeHtml(sentAt)}</td>
                </tr>
              </table>

              <p style="margin:22px 0 10px;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#71717a;font-weight:700;">Message</p>
              <div style="background:#fafafa;border:1px solid #e4e4e7;border-radius:10px;padding:16px 18px;font-size:15px;line-height:1.75;color:#27272a;">
                ${formatMessageHtml(message)}
              </div>

              <table role="presentation" cellspacing="0" cellpadding="0" style="margin:24px 0 6px;">
                <tr>
                  <td style="border-radius:8px;background:#dc2626;">
                    <a href="${replyHref}" style="display:inline-block;padding:12px 20px;font-size:14px;font-weight:700;color:#ffffff;text-decoration:none;">
                      Reply to ${safeName}
                    </a>
                  </td>
                  <td width="10"></td>
                  <td style="border-radius:8px;background:#111111;">
                    <a href="${gmailHref}" style="display:inline-block;padding:12px 20px;font-size:14px;font-weight:700;color:#ffffff;text-decoration:none;">
                      Open in Gmail
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding:16px 28px 24px;">
              <p style="margin:0;font-size:12px;line-height:1.7;color:#71717a;">
                Tip: press <strong style="color:#3f3f46;">Reply</strong> in your inbox — it goes directly to
                <a href="mailto:${safeEmail}" style="color:#dc2626;text-decoration:none;">${safeEmail}</a>.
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
    subject: `${name} messaged you — ${subject}`,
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
    subject: `I've received your message — Abdul Rehman`,
    text,
    html,
  };
}
