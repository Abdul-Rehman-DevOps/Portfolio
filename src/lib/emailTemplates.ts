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

/** Confirmation email sent back to the person who submitted the form */
export function buildSenderConfirmationEmail(payload: ContactPayload) {
  const { name, email, subject, message, sentAt, siteUrl } = payload;
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const firstName = escapeHtml(name.split(/\s+/)[0] || name);

  const text = [
    `Hi ${name},`,
    '',
    'I have received your email.',
    '',
    'Thank you for contacting me through my portfolio. This is a confirmation that your message was delivered successfully to Abdul Rehman.',
    'I will review your message carefully and get back to you as soon as possible.',
    '',
    'Confirmation details',
    '-------------------',
    `Name: ${name}`,
    `Your email: ${email}`,
    `Subject: ${subject}`,
    `Received: ${sentAt}`,
    '',
    'Your message:',
    message,
    '',
    'If you need to add more details, simply reply to this email.',
    '',
    'Best regards,',
    'Abdul Rehman',
    'Senior DevSecOps Engineer',
    'Cloud / Kubernetes / Security / Automation',
    'https://www.abdulrehman.cz',
    'abdulrehman.devops@gmail.com',
  ].join('\n');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>I have received your email</title>
</head>
<body style="margin:0;padding:0;background:#0b0b0b;font-family:Arial,Helvetica,sans-serif;color:#e5e5e5;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#0b0b0b;padding:28px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background:#121212;border:1px solid #2a2a2a;border-radius:14px;overflow:hidden;">
          <tr>
            <td style="background:linear-gradient(135deg,#7f1d1d,#dc2626);padding:24px 28px;">
              <p style="margin:0;font-size:12px;letter-spacing:0.16em;text-transform:uppercase;color:#fecaca;font-weight:700;">Abdul Rehman · Portfolio</p>
              <h1 style="margin:10px 0 0;font-size:24px;line-height:1.3;color:#ffffff;">I have received your email</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:28px;">
              <p style="margin:0 0 14px;font-size:15px;line-height:1.7;color:#d4d4d4;">
                Hi <strong style="color:#ffffff;">${firstName}</strong>,
              </p>
              <p style="margin:0 0 14px;font-size:15px;line-height:1.7;color:#d4d4d4;">
                Thank you for contacting me. This email confirms that I have
                <strong style="color:#ffffff;">successfully received your message</strong>
                and it is now in my inbox.
              </p>
              <p style="margin:0 0 18px;font-size:15px;line-height:1.7;color:#d4d4d4;">
                I will review your note and reply to
                <a href="mailto:${safeEmail}" style="color:#f87171;text-decoration:none;font-weight:700;">${safeEmail}</a>
                as soon as possible.
              </p>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#1a1a1a;border:1px solid #2f2f2f;border-radius:10px;margin:0 0 18px;">
                <tr>
                  <td style="padding:14px 18px;border-bottom:1px solid #2f2f2f;">
                    <p style="margin:0;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#a3a3a3;">Status</p>
                    <p style="margin:6px 0 0;font-size:15px;font-weight:700;color:#4ade80;">Received successfully</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding:14px 18px;border-bottom:1px solid #2f2f2f;">
                    <p style="margin:0;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#a3a3a3;">Your name</p>
                    <p style="margin:6px 0 0;font-size:15px;color:#f5f5f5;">${safeName}</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding:14px 18px;border-bottom:1px solid #2f2f2f;">
                    <p style="margin:0;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#a3a3a3;">Your email</p>
                    <p style="margin:6px 0 0;font-size:15px;color:#f5f5f5;">${safeEmail}</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding:14px 18px;border-bottom:1px solid #2f2f2f;">
                    <p style="margin:0;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#a3a3a3;">Subject</p>
                    <p style="margin:6px 0 0;font-size:15px;color:#f5f5f5;">${safeSubject}</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding:14px 18px;">
                    <p style="margin:0;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#a3a3a3;">Received at</p>
                    <p style="margin:6px 0 0;font-size:14px;color:#d4d4d4;">${escapeHtml(sentAt)}</p>
                  </td>
                </tr>
              </table>

              <p style="margin:0 0 10px;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#a3a3a3;font-weight:700;">Your original message</p>
              <div style="background:#1a1a1a;border:1px solid #2f2f2f;border-radius:10px;padding:16px 18px;font-size:14px;line-height:1.7;color:#cfcfcf;">
                ${formatMessageHtml(message)}
              </div>

              <p style="margin:18px 0 0;font-size:14px;line-height:1.7;color:#a3a3a3;">
                Need to add more details? Just reply to this email and it will come directly to me.
              </p>

              <table role="presentation" cellspacing="0" cellpadding="0" style="margin:24px 0 6px;">
                <tr>
                  <td style="border-radius:999px;background:#dc2626;">
                    <a href="${escapeHtml(siteUrl)}" style="display:inline-block;padding:12px 22px;font-size:14px;font-weight:700;color:#ffffff;text-decoration:none;">
                      Visit my portfolio
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:20px 28px 24px;border-top:1px solid #2a2a2a;">
              <p style="margin:0 0 2px;font-size:15px;font-weight:700;color:#ffffff;">Best regards,</p>
              <p style="margin:0 0 4px;font-size:15px;font-weight:700;color:#ffffff;">Abdul Rehman</p>
              <p style="margin:0 0 10px;font-size:13px;color:#a3a3a3;">Senior DevSecOps Engineer · Cloud / Kubernetes / Security</p>
              <p style="margin:0;font-size:12px;line-height:1.8;color:#8a8a8a;">
                <a href="${escapeHtml(siteUrl)}" style="color:#f87171;text-decoration:none;">www.abdulrehman.cz</a><br />
                <a href="mailto:abdulrehman.devops@gmail.com" style="color:#f87171;text-decoration:none;">abdulrehman.devops@gmail.com</a>
              </p>
              <p style="margin:14px 0 0;font-size:11px;color:#6b6b6b;">
                This confirmation was sent to ${safeEmail} because a message was submitted on my contact form.
                If this was not you, you can ignore this email.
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
    subject: `I have received your email — Abdul Rehman`,
    text,
    html,
  };
}
