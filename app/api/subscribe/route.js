import { NextResponse } from 'next/server';
import { addContact, sendFreebieEmail } from '@/lib/email';
import { supabaseAdmin } from '@/lib/supabase';
import { getPostPrintables } from '@/lib/posts';
import { SITE } from '@/lib/site';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Bad request.' }, { status: 400 });
  }
  const email = String(body?.email || '').trim().toLowerCase().slice(0, 200);
  const name = String(body?.name || '').trim().slice(0, 80);
  const newsletter = body?.newsletter !== false;
  const source = String(body?.source || 'site').slice(0, 60);
  if (!EMAIL_RE.test(email)) return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });

  const db = supabaseAdmin();
  if (db) {
    // New subscribers start the welcome series at step 1 (this email). Existing ones keep their place.
    const { data: existing } = await db.from('subscribers').select('id,newsletter').eq('email', email).maybeSingle();
    if (existing) {
      if (newsletter && !existing.newsletter) await db.from('subscribers').update({ newsletter: true, unsubscribed_at: null }).eq('id', existing.id);
    } else {
      await db.from('subscribers').insert({ email, name: name || null, newsletter, source, welcome_step: 1 }).then(() => {}, () => {});
    }
  }
  try {
    await addContact({ email, name, newsletter });
  } catch (e) {
    console.error('resend contact failed', e?.message);
  }
  const abs = (u) => (u.startsWith('http') ? u : `${SITE.url}${u}`);
  const all = getPostPrintables().map((f) => ({ title: f.title, url: abs(f.url) }));
  // From a blog post: send that post's printable first, then the rest of the library
  const requested = typeof body?.printable === 'string' ? all.find((f) => f.url === abs(body.printable)) : null;
  const items = requested ? [requested, ...all.filter((f) => f !== requested)] : all;
  try {
    await sendFreebieEmail({ to: email, name, items });
  } catch (e) {
    console.error('freebie email failed', e?.message);
  }
  return NextResponse.json({ ok: true });
}
