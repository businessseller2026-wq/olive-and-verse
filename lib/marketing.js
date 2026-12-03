import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import matter from 'gray-matter';
import { marked } from 'marked';
import { SITE, formatPrice } from './site';
import { shell, button, esc } from './email';
import { TITLES } from '@/data/products';
import { getPost } from './posts';

// Marketing emails live as Markdown files:
//   content/emails/welcome/day-2.md, day-5.md   (welcome series, sent N days after sign-up)
//   content/emails/weekly/YYYY-MM-DD.md          (weekly verse email, sent that Sunday at 6 a.m. Central)
// Front matter: subject, preheader, featured (book slug, optional), post (blog slug, optional)
const DIR = path.join(process.cwd(), 'content', 'emails');

export const WELCOME_STEPS = [
  { step: 2, file: 'day-2', afterDays: 2 },
  { step: 3, file: 'day-5', afterDays: 5 },
];

export function listEmails(type) {
  const d = path.join(DIR, type);
  if (!fs.existsSync(d)) return [];
  return fs.readdirSync(d).filter((f) => f.endsWith('.md')).map((f) => f.replace(/\.md$/, '')).sort();
}

export function loadEmail(type, slug) {
  if (!/^[a-z0-9-]+$/.test(slug) || !['welcome', 'weekly'].includes(type)) return null;
  const f = path.join(DIR, type, `${slug}.md`);
  if (!fs.existsSync(f)) return null;
  const { data, content } = matter(fs.readFileSync(f, 'utf8'));
  return { type, slug, ...data, content };
}

// Unsubscribe links are signed so nobody can unsubscribe someone else
const secret = () => process.env.UNSUBSCRIBE_SECRET || process.env.CRON_SECRET || 'dev-secret';
export function unsubToken(email) {
  return crypto.createHmac('sha256', secret()).update(email.toLowerCase()).digest('hex').slice(0, 32);
}
export function unsubUrl(email) {
  return `${SITE.url}/api/unsubscribe?e=${encodeURIComponent(email)}&t=${unsubToken(email)}`;
}

const style = (html) =>
  html
    .replace(/<h2>/g, '<h2 style="font-family:Georgia,serif;font-weight:400;font-size:22px;margin:24px 0 8px">')
    .replace(/<p>/g, '<p style="margin:0 0 14px">')
    .replace(/<a href=/g, '<a style="color:#2F3B26" href=')
    .replace(/<blockquote>/g, '<blockquote style="margin:18px 0;padding:18px 20px;background:#EBE0D0;border-top:2px solid #7A5724;font-family:Georgia,serif;font-size:18px;line-height:1.5">');

function bookCard(slug) {
  const b = TITLES.find((t) => t.slug === slug && !t.hidden);
  if (!b) return '';
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:22px 0;background:#2F3B26"><tr>
<td width="110" style="padding:18px"><img src="${SITE.url}${b.image.replace('.webp', '.png')}" width="90" alt="" style="display:block;width:90px;height:auto;background:#FBF7F0"></td>
<td style="padding:18px 18px 18px 0;color:#F5ECE1;font-size:15px;line-height:1.5">
<div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#D9BE85;margin-bottom:6px">Featured study</div>
<div style="font-family:Georgia,serif;font-size:20px;margin-bottom:6px">${esc(b.name)}</div>
<div style="margin-bottom:12px">${esc(b.forWho)}. Printable, ${formatPrice(b.price)}.</div>
<a href="${SITE.url}/shop/${b.slug}" style="display:inline-block;background:#D9BE85;color:#2A2924;text-decoration:none;font-weight:bold;padding:10px 16px">See the study</a>
</td></tr></table>`;
}

function postCard(slug) {
  const p = getPost(slug);
  if (!p) return '';
  return `<p style="margin:18px 0">${button(`${SITE.url}/blog/${p.slug}`, `Read: ${p.title}`)}</p>`;
}

export function renderEmail(email, toEmail) {
  const body = style(marked.parse(email.content)) + (email.post ? postCard(email.post) : '') + (email.featured ? bookCard(email.featured) : '');
  const footer = `<br><br>${SITE.name} · ${SITE.company} · ${SITE.mailingAddress}<br>You're getting this because you signed up at ${SITE.url.replace(/^https?:\/\//, '')}. <a href="${toEmail ? unsubUrl(toEmail) : '#'}" style="color:#5B574E">Unsubscribe</a>`;
  return { subject: email.subject, html: shell(email.title || email.subject, body, footer, email.preheader || '') };
}
