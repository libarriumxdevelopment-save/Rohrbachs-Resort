import nodemailer from 'nodemailer';

export async function database(path: string, method: string, body: unknown, prefer?: string) {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key || !process.env.SUPABASE_URL) throw new Error('Database configuration missing');
  const response = await fetch(process.env.SUPABASE_URL + '/rest/v1/' + path, {
    method, cache: 'no-store', signal: AbortSignal.timeout(10000),
    headers: { apikey: key, Authorization: 'Bearer ' + key, 'Content-Type': 'application/json', Prefer: prefer || '' },
    body: JSON.stringify(body),
  });
  if (!response.ok) throw new Error('Database operation failed');
  return response;
}

async function send(subject: string, text: string) {
  const e = process.env;
  const mail = { from: e.BOOKING_FROM, to: e.BOOKING_TO, subject, text };
  if (!mail.from || !mail.to) throw new Error('Missing resort mailbox');
  if (e.BOOKING_MAIL_PROVIDER === 'smtp') {
    const port = Number(e.SMTP_PORT || 465);
    if (!e.SMTP_HOST || !e.SMTP_USER || !e.SMTP_PASSWORD) throw new Error('SMTP configuration missing');
    await nodemailer.createTransport({host: e.SMTP_HOST, port, secure: port === 465,
      requireTLS: true, connectionTimeout: 8000, socketTimeout: 12000,
      auth: {user: e.SMTP_USER, pass: e.SMTP_PASSWORD}}).sendMail(mail);
    return;
  }
  if (e.BOOKING_MAIL_PROVIDER !== 'gmail') throw new Error('Select a mail provider');
  const token = await fetch('https://oauth2.googleapis.com/token', {method:'POST', signal: AbortSignal.timeout(8000),
    body: new URLSearchParams({client_id:e.GMAIL_CLIENT_ID || '', client_secret:e.GMAIL_CLIENT_SECRET || '',
      refresh_token:e.GMAIL_REFRESH_TOKEN || '', grant_type:'refresh_token'})});
  if (!token.ok) throw new Error('Gmail authorization failed');
  const message = await nodemailer.createTransport({streamTransport:true,buffer:true,newline:'windows'}).sendMail(mail);
  if (!Buffer.isBuffer(message.message)) throw new Error('Gmail message encoding failed');
  const sent = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {method:'POST',
    signal: AbortSignal.timeout(10000), headers:{Authorization:'Bearer ' + (await token.json()).access_token,'Content-Type':'application/json'},
    body:JSON.stringify({raw:message.message.toString('base64url')})});
  if (!sent.ok) throw new Error('Gmail delivery failed');
}

export async function deliverOne(target: string | null) {
  const [b] = await (await database('rpc/claim_booking_mail','POST',{target})).json();
  if (!b) return false;
  await send('Booking request ' + b.id, [
    'Reference: ' + b.id, 'Guest: ' + b.name, 'Phone: ' + b.phone,
    'Stay: ' + b.check_in + ' to ' + b.check_out, 'Accommodation: ' + b.accommodation,
    'Guests: ' + b.guests, 'Message: ' + b.message,
  ].join('\n'));
  await database('bookings?id=eq.' + b.id,'PATCH',{notified_at:new Date().toISOString()});
  return true;
}
