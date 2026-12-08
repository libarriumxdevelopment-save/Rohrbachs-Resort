'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { database } from '@/lib/booking-mail';

const cookieName = 'resort_owner';

async function auth(path: string, token?: string, body?: object) {
  const key = process.env.SUPABASE_ANON_KEY;
  if (!key || !process.env.SUPABASE_URL || !process.env.BOOKING_OWNER_USER_ID) throw new Error('Owner access is not configured');
  return fetch(process.env.SUPABASE_URL + '/auth/v1/' + path, {
    method: body ? 'POST' : 'GET', cache: 'no-store', signal: AbortSignal.timeout(10000),
    headers: {apikey: key, Authorization: 'Bearer ' + (token || key), 'Content-Type': 'application/json'},
    body: body ? JSON.stringify(body) : undefined,
  });
}

export async function isOwner() {
  const token = (await cookies()).get(cookieName)?.value;
  if (!token) return false;
  const response = await auth('user', token);
  return response.ok && (await response.json()).id === process.env.BOOKING_OWNER_USER_ID;
}

export async function signIn(form: FormData) {
  let destination = '/owner/login?notice=credentials';
  try {
    const response = await auth('token?grant_type=password', undefined, {
      email: String(form.get('email')).trim(), password: String(form.get('password')),
    });
    if (response.ok) {
      const session = await response.json();
      if (session.user?.id === process.env.BOOKING_OWNER_USER_ID && session.access_token) {
        (await cookies()).set(cookieName, session.access_token, {httpOnly:true, secure:process.env.NODE_ENV === 'production',
          sameSite:'strict', path:'/owner', maxAge:session.expires_in});
        destination = '/owner';
      }
    }
  } catch { destination = '/owner/login?notice=offline'; }
  redirect(destination);
}

export async function signOut() {
  const token = (await cookies()).get(cookieName)?.value;
  if (token) {
    try { await auth('logout?scope=local', token, {}); } catch { /* Always clear the browser session. */ }
  }
  (await cookies()).set(cookieName, '', {path:'/owner', maxAge:0});
  redirect('/owner');
}

export async function changeStatus(form: FormData) {
  if (!await isOwner()) redirect('/owner');
  const id = String(form.get('id'));
  const previous = String(form.get('previous'));
  const next = String(form.get('next'));
  const allowed = previous === 'requested' && ['confirmed','declined'].includes(next) ||
    previous === 'confirmed' && next === 'cancelled';
  if (!allowed || !/^[a-f0-9-]{36}$/i.test(id)) redirect('/owner?notice=conflict');
  let notice = 'saved';
  try {
    const response = await database('bookings?id=eq.' + id + '&status=eq.' + previous + '&select=id',
      'PATCH', {status:next}, 'return=representation');
    if (!(await response.json()).length) notice = 'conflict';
  } catch { notice = 'offline'; }
  redirect('/owner?view=' + previous + '&notice=' + notice);
}
