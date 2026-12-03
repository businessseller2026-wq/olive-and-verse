import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { client, send, FROM } from '@/lib/email';
import { SITE } from '@/lib/site';
import { WELCOME_STEPS, loadEmail, renderEmail } from '@/lib/marketing';

// Runs every day at 12:00 UTC (6 a.m. Central in winter, 7 a.m. in summer) via vercel.json.
// 1. Sends the next welcome email to subscribers who are due one.
// 2. On Sundays, sends that day's weekly verse email if content/emails/weekly/<date>.md exists.
export const dynamic = 'force-dynamic';
export const maxDuration = 300;

function todayCentral() {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Chicago', year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short' }).formatToParts(new Date());
  const get = (t) => parts.find((p) => p.type === t).value;
  return { date: `${get('year')}-${get('month')}-${get('day')}`, weekday: get('weekday') };
}

async function sendToList(r, email, recipients) {
  let sent = 0;
  for (let i = 0; i < recipients.length; i += 100) {
    const chunk = recipients.slice(i, i + 100).map((to) => {
      const { subject, html } = renderEmail(email, to);
      return { from: FROM(), to, subject, html, replyTo: SITE.email, headers: { 'List-Unsubscribe': `<${SITE.url}/api/unsubscribe?e=${encodeURIComponent(to)}>` } };
    });
    const { error } = await r.batch.send(chunk);
    if (error) throw new Error(`Resend batch: ${error.message || JSON.stringify(error)}`);
    sent += chunk.length;
  }
  return sent;
}

export async function GET(req) {
  const auth = req.headers.get('authorization');
  if (!process.env.CRON_SECRET || auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }
  const db = supabaseAdmin();
  const r = client();
  if (!db || !r) return NextResponse.json({ error: 'not configured' }, { status: 503 });
  const report = { welcome: {}, weekly: null };

  // 1. Welcome series
  for (const w of WELCOME_STEPS) {
    const email = loadEmail('welcome', w.file);
    if (!email) continue;
    const cutoff = new Date(Date.now() - w.afterDays * 86400000).toISOString();
    const { data: due, error } = await db
      .from('subscribers')
      .select('id,email')
      .eq('newsletter', true)
      .eq('welcome_step', w.step - 1)
      .lte('created_at', cutoff)
      .limit(500);
    if (error) { report.welcome[w.file] = `error: ${error.message}`; continue; }
    let n = 0;
    for (const s of due || []) {
      try {
        const { subject, html } = renderEmail(email, s.email);
        await send(r, { from: FROM(), to: s.email, subject, html, replyTo: SITE.email });
        await db.from('subscribers').update({ welcome_step: w.step }).eq('id', s.id);
        n++;
      } catch (e) {
        console.error('welcome email failed', s.email, e?.message);
      }
    }
    report.welcome[w.file] = n;
  }

  // 2. Weekly verse email (Sundays)
  const { date, weekday } = todayCentral();
  const url = new URL(req.url);
  const force = url.searchParams.get('weekly'); // optional: ?weekly=YYYY-MM-DD to send a specific one
  const weeklySlug = force || (weekday === 'Sun' ? date : null);
  if (weeklySlug) {
    const email = loadEmail('weekly', weeklySlug);
    const key = `weekly:${weeklySlug}`;
    const { data: already } = await db.from('email_sends').select('key').eq('key', key).maybeSingle();
    if (!email) report.weekly = `no email file for ${weeklySlug}`;
    else if (already) report.weekly = `already sent ${weeklySlug}`;
    else {
      const { data: subs, error } = await db.from('subscribers').select('email').eq('newsletter', true).limit(10000);
      if (error) report.weekly = `error: ${error.message}`;
      else {
        await db.from('email_sends').insert({ key, recipients: subs.length });
        try {
          report.weekly = { sent: await sendToList(r, email, subs.map((s) => s.email)) };
        } catch (e) {
          report.weekly = `error: ${e.message}`;
          await db.from('email_sends').delete().eq('key', key);
        }
      }
    }
  }
  console.log('daily cron', JSON.stringify(report));
  return NextResponse.json(report);
}
