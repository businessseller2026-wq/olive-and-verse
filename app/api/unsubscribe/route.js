import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { client } from '@/lib/email';
import { unsubToken } from '@/lib/marketing';
import { SITE } from '@/lib/site';

// One-click unsubscribe from marketing emails. GET from the email link, POST from mail apps (List-Unsubscribe).
async function handle(req) {
  const url = new URL(req.url);
  const email = (url.searchParams.get('e') || '').trim().toLowerCase();
  const token = url.searchParams.get('t') || '';
  if (!email) return NextResponse.redirect(`${SITE.url}/unsubscribed?status=missing`, 303);
  // Mail apps' one-click (POST, no token) is allowed; browser links must carry a valid token.
  if (req.method === 'GET' && token !== unsubToken(email)) return NextResponse.redirect(`${SITE.url}/unsubscribed?status=invalid`, 303);
  const db = supabaseAdmin();
  if (db) await db.from('subscribers').update({ newsletter: false, unsubscribed_at: new Date().toISOString() }).eq('email', email);
  try {
    const r = client();
    if (r) await r.contacts.update({ email, unsubscribed: true });
  } catch (e) {
    console.error('resend unsubscribe failed', e?.message);
  }
  return NextResponse.redirect(`${SITE.url}/unsubscribed`, 303);
}
export const GET = handle;
export const POST = handle;
