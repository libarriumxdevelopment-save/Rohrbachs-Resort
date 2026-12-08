import { deliverOne } from '@/lib/booking-mail';
export const dynamic = 'force-dynamic';
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get('Authorization') !== 'Bearer ' + secret) return new Response(null,{status:401});
  try {
    let sent = 0;
    while (sent < 5 && await deliverOne(null)) sent++;
    return Response.json({sent});
  } catch { return new Response(null,{status:503}); }
}
