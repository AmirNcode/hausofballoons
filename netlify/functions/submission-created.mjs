// Netlify event-triggered function.
//
// Netlify automatically invokes a function named `submission-created` after a
// form submission is verified and stored. Event and inquiry emails use Resend.
//
// Deliberately dependency-free: it uses the global `fetch` available on the
// Netlify Node runtime, so the site keeps its zero-dependency, static footprint.
//
// Required env var:  RESEND_API_KEY
// Optional env vars: EVENT_FROM_EMAIL (default below — must be a Resend-verified
//                    sender), EVENT_REPLY_TO


const SITE_URL = 'https://hausofballoons.ca';

const EVENT = {
  when: 'Sunday, July 12, 2026 · 3:00 – 10:00 PM',
  address: '701-107 E 3rd Ave, Vancouver',
  theme: 'All white — please come dressed head to toe in white',
  music: 'Music by DJ DAFO',
  rooftop: 'Drinks & Vancouver sunset views',
  catering: 'Catering by Velvet Spoon',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=107+E+3rd+Ave%2C+Vancouver%2C+BC+V5T+1C7',
  icsUrl: `${SITE_URL}/events/launch-party/launch-party.ics`,
  googleCalUrl:
    'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Haus+of+Balloons+Launch+Party&dates=20260712T220000Z/20260713T050000Z&details=An+all-white+rooftop+party.+Music+by+DJ+DAFO%2C+drinks%2C+Vancouver+sunset+views%2C+catering+by+Velvet+Spoon.&location=701-107+E+3rd+Ave%2C+Vancouver%2C+BC+V5T+1C7',
};

export function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function guestCountLine(totalAttending) {
  const n = Number.parseInt(totalAttending, 10);
  if (!Number.isFinite(n) || n < 1) return '';
  return `We&rsquo;ve got you down for <strong>${n}</strong> ${n === 1 ? 'guest' : 'guests'}.`;
}

export function buildEmailHtml({ name, totalAttending } = {}) {
  const safeName = escapeHtml(name).trim() || 'there';
  const countLine = guestCountLine(totalAttending);

  const detail = (label, value) => `
    <tr>
      <td style="padding:10px 0;border-bottom:1px solid #f0e6e6;font-family:Georgia,'Times New Roman',serif;color:#ef6149;font-size:12px;letter-spacing:.08em;text-transform:uppercase;width:120px;vertical-align:top;">${label}</td>
      <td style="padding:10px 0;border-bottom:1px solid #f0e6e6;font-family:Helvetica,Arial,sans-serif;color:#3a2a2a;font-size:15px;line-height:1.5;">${value}</td>
    </tr>`;

  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#faf5f2;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#faf5f2;padding:28px 12px;">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:20px;overflow:hidden;box-shadow:0 18px 50px rgba(141,11,11,.08);">
        <tr><td style="height:6px;background:linear-gradient(90deg,#ef6149,#e6a338,#5cb89a,#ef9fb1,#b1a1dd);"></td></tr>
        <tr><td style="padding:36px 36px 8px;text-align:center;">
          <p style="margin:0 0 6px;font-family:Georgia,'Times New Roman',serif;font-style:italic;color:#8d0b0b;font-size:16px;">You&rsquo;re on the list</p>
          <h1 style="margin:0;font-family:Georgia,'Times New Roman',serif;color:#8d0b0b;font-size:30px;line-height:1.1;letter-spacing:.02em;">HAUS OF BALLOONS</h1>
          <p style="margin:10px 0 0;font-family:Helvetica,Arial,sans-serif;color:#ef6149;font-size:12px;font-weight:bold;letter-spacing:.16em;text-transform:uppercase;">Launch Party</p>
        </td></tr>
        <tr><td style="padding:20px 36px 4px;">
          <p style="margin:0 0 12px;font-family:Helvetica,Arial,sans-serif;color:#3a2a2a;font-size:16px;line-height:1.6;">Hi ${safeName},</p>
          <p style="margin:0 0 8px;font-family:Helvetica,Arial,sans-serif;color:#3a2a2a;font-size:16px;line-height:1.6;">Thank you for your RSVP — we can&rsquo;t wait to celebrate with you at our all-white rooftop party. ${countLine}</p>
        </td></tr>
        <tr><td style="padding:12px 36px 8px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
            ${detail('When', EVENT.when)}
            ${detail('Where', `<a href="${EVENT.mapUrl}" style="color:#8d0b0b;">${EVENT.address}</a>`)}
            ${detail('Theme', EVENT.theme)}
            ${detail('Music', EVENT.music)}
            ${detail('Rooftop', EVENT.rooftop)}
            ${detail('Catering', EVENT.catering)}
          </table>
        </td></tr>
        <tr><td style="padding:24px 36px 8px;text-align:center;">
          <a href="${EVENT.icsUrl}" style="display:inline-block;margin:0 6px 10px;padding:13px 26px;background:#8d0b0b;color:#ffffff;font-family:Helvetica,Arial,sans-serif;font-size:15px;font-weight:bold;text-decoration:none;border-radius:999px;">Add to calendar</a>
          <a href="${EVENT.googleCalUrl}" style="display:inline-block;margin:0 6px 10px;padding:12px 24px;border:2px solid #8d0b0b;color:#8d0b0b;font-family:Helvetica,Arial,sans-serif;font-size:15px;font-weight:bold;text-decoration:none;border-radius:999px;">Google Calendar</a>
        </td></tr>
        <tr><td style="padding:16px 36px 6px;text-align:center;">
          <p style="margin:0;font-family:Georgia,'Times New Roman',serif;font-style:italic;color:#ef6149;font-size:15px;">See you on the rooftop.</p>
        </td></tr>
        <tr><td style="padding:2px 36px 32px;text-align:center;">
          <p style="margin:0;font-family:Helvetica,Arial,sans-serif;font-size:14px;line-height:1.9;">
            <a href="${SITE_URL}" style="color:#8d0b0b;text-decoration:none;margin:0 12px;">🌐&nbsp;hausofballoons.ca</a>
            <a href="https://instagram.com/hausofballoons.ca" style="color:#8d0b0b;text-decoration:none;margin:0 12px;">📸&nbsp;@hausofballoons.ca</a>
          </p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

export function buildEmailText({ name, totalAttending } = {}) {
  const safeName = (name || '').trim() || 'there';
  const n = Number.parseInt(totalAttending, 10);
  const count = Number.isFinite(n) && n >= 1 ? `\nWe've got you down for ${n} ${n === 1 ? 'guest' : 'guests'}.` : '';
  return `You're on the list — Haus of Balloons Launch Party

Hi ${safeName},

Thank you for your RSVP — we can't wait to celebrate with you at our all-white rooftop party.${count}

When:    ${EVENT.when}
Where:   ${EVENT.address}
Theme:   ${EVENT.theme}
Music:   ${EVENT.music}
Rooftop: ${EVENT.rooftop}
Catering: ${EVENT.catering}

Add to calendar: ${EVENT.icsUrl}
Google Calendar: ${EVENT.googleCalUrl}
Directions:      ${EVENT.mapUrl}

See you on the rooftop.

Website:   ${SITE_URL}
Instagram: https://instagram.com/hausofballoons.ca

Haus of Balloons`;
}

export function buildQuoteEmailHtml({ name } = {}) {
  const safeName = escapeHtml(name).trim() || 'there';

  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#faf5f2;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#faf5f2;padding:28px 12px;">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:20px;overflow:hidden;box-shadow:0 18px 50px rgba(141,11,11,.08);">
        <tr><td style="height:6px;background:linear-gradient(90deg,#ef6149,#e6a338,#5cb89a,#ef9fb1,#b1a1dd);"></td></tr>
        <tr><td style="padding:36px 36px 8px;text-align:center;">
          <p style="margin:0 0 6px;font-family:Georgia,'Times New Roman',serif;font-style:italic;color:#8d0b0b;font-size:16px;">We&rsquo;ve received your inquiry</p>
          <h1 style="margin:0;font-family:Georgia,'Times New Roman',serif;color:#8d0b0b;font-size:30px;line-height:1.1;letter-spacing:.02em;">HAUS OF BALLOONS</h1>
          <p style="margin:10px 0 0;font-family:Helvetica,Arial,sans-serif;color:#ef6149;font-size:12px;font-weight:bold;letter-spacing:.16em;text-transform:uppercase;">Custom Balloon Moments</p>
        </td></tr>
        <tr><td style="padding:24px 36px 8px;">
          <p style="margin:0 0 12px;font-family:Helvetica,Arial,sans-serif;color:#3a2a2a;font-size:16px;line-height:1.6;">Hi ${safeName},</p>
          <p style="margin:0 0 12px;font-family:Helvetica,Arial,sans-serif;color:#3a2a2a;font-size:16px;line-height:1.6;">Thank you for reaching out to Haus of Balloons. We&rsquo;ve received your event details and are excited to learn more about what you&rsquo;re planning.</p>
          <p style="margin:0;font-family:Helvetica,Arial,sans-serif;color:#3a2a2a;font-size:16px;line-height:1.6;">A member of our team will respond with your custom quote within <strong>48 hours</strong>.</p>
        </td></tr>
        <tr><td style="padding:24px 36px 8px;text-align:center;">
          <a href="${SITE_URL}" style="display:inline-block;padding:13px 26px;background:#8d0b0b;color:#ffffff;font-family:Helvetica,Arial,sans-serif;font-size:15px;font-weight:bold;text-decoration:none;border-radius:999px;">Visit Haus of Balloons</a>
        </td></tr>
        <tr><td style="padding:16px 36px 6px;text-align:center;">
          <p style="margin:0;font-family:Georgia,'Times New Roman',serif;font-style:italic;color:#ef6149;font-size:15px;">We can&rsquo;t wait to bring your vision to life.</p>
        </td></tr>
        <tr><td style="padding:2px 36px 32px;text-align:center;">
          <p style="margin:0;font-family:Helvetica,Arial,sans-serif;font-size:14px;line-height:1.9;">
            <a href="${SITE_URL}" style="color:#8d0b0b;text-decoration:none;margin:0 12px;">🌐&nbsp;hausofballoons.ca</a>
            <a href="https://instagram.com/hausofballoons.ca" style="color:#8d0b0b;text-decoration:none;margin:0 12px;">📸&nbsp;@hausofballoons.ca</a>
          </p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

export function buildQuoteEmailText({ name } = {}) {
  const safeName = (name || '').trim() || 'there';
  return `We received your inquiry — Haus of Balloons

Hi ${safeName},

Thank you for reaching out to Haus of Balloons. We've received your event details and are excited to learn more about what you're planning.

A member of our team will respond with your custom quote within 48 hours.

We can't wait to bring your vision to life.

Website:   ${SITE_URL}
Instagram: https://instagram.com/hausofballoons.ca

Haus of Balloons`;
}

const WORKSHOP_FORM = 'christmas-cookie-box-2026';

function workshopEmail(name, guests) {
  const amount = `$${guests * 35} CAD`;
  const recipient = 'toronto@hausofballoons.ca';
  const group = `${guests} ${guests === 1 ? 'person' : 'people'} at $35 CAD per person`;
  const subject = `Christmas Cookie Box Workshop · Your ${amount} e-transfer`;
  const paragraphs = [
    `Hi ${name},`,
    `Thank you for registering for the Christmas Cookie Box Workshop. We received your registration for ${group}.`,
    `To confirm your registration, send one Interac e-Transfer of ${amount} to ${recipient}. Include your registration name (${name}) in the transfer message.`,
    'Once we receive payment, our team will email you the exact address near Yonge & Finch in North York.',
    'Saturday, December 12, 2026 (Toronto time). Starts at 5pm, ends at 9pm. Drop in any time between.',
    'Narella Pastry × Haus of Balloons',
  ];
  return {
    subject,
    text: paragraphs.join('\n\n'),
    html: `<div style="max-width:560px;margin:auto;padding:24px;color:#193f32;font:16px/1.55 Arial,sans-serif">
      <h1 style="font: bold 26px Georgia,serif">Christmas Cookie Box Workshop</h1>
      ${paragraphs.map(line => `<p>${escapeHtml(line)}</p>`).join('')}
    </div>`,
  };
}

export const handler = async (event) => {
  let submission;
  try {
    submission = JSON.parse(event.body || '{}');
  } catch {
    return { statusCode: 400, body: 'Invalid submission payload' };
  }

  const payload = submission.payload || {};

  const formName = payload.form_name;
  if (!['launch-party-rsvp', 'quote', WORKSHOP_FORM].includes(formName)) {
    return { statusCode: 200, body: 'Ignored — not a confirmation-email form' };
  }

  const data = payload.data || {};
  const to = String(data.email || '').trim();
  if (!to) {
    return { statusCode: 200, body: 'Skipped — no email in submission' };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('RESEND_API_KEY is not set — cannot send confirmation email.');
    return { statusCode: 200, body: 'Skipped — email not configured' };
  }

  const from = process.env.EVENT_FROM_EMAIL || 'Haus of Balloons <hello@hausofballoons.ca>';
  const replyTo = process.env.EVENT_REPLY_TO;

  let message;
  if (formName === WORKSHOP_FORM) {
    const guests = Number(data['total-attending']);
    if (!Number.isSafeInteger(guests * 35) || !Number.isInteger(guests) || guests < 1) {
      return { statusCode: 400, body: 'Invalid workshop attendee count' };
    }
    message = workshopEmail(String(data.name || '').trim(), guests);
  } else if (formName === 'quote') {
    message = {
      subject: 'We received your inquiry — Haus of Balloons',
      html: buildQuoteEmailHtml(data),
      text: buildQuoteEmailText(data),
    };
  } else {
    const guest = { name: data.name, totalAttending: data['total-attending'] };
    message = {
      subject: 'You’re on the list — Haus of Balloons Launch Party',
      html: buildEmailHtml(guest),
      text: buildEmailText(guest),
    };
  }
  const body = { from, to, ...message };
  if (replyTo) body.reply_to = replyTo;

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'User-Agent': 'haus-of-balloons/1.0',
        ...(formName === WORKSHOP_FORM && payload.id ? { 'Idempotency-Key': `workshop/${payload.id}` } : {}),
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const detail = await res.text();
      console.error(`Resend API error ${res.status}: ${detail}`);
      return { statusCode: formName === WORKSHOP_FORM ? 502 : 200, body: 'Email send failed (logged)' };
    }

    return { statusCode: 200, body: 'Confirmation email sent' };
  } catch (err) {
    console.error('Failed to send RSVP confirmation email:', err);
    return { statusCode: formName === WORKSHOP_FORM ? 502 : 200, body: 'Email send errored (logged)' };
  }
};
