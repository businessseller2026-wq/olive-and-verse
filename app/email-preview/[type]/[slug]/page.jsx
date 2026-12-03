import { notFound } from 'next/navigation';
import { loadEmail, renderEmail } from '@/lib/marketing';

// Preview a marketing email in the browser: /email-preview/welcome/day-2 or /email-preview/weekly/2026-12-06
export const metadata = { robots: { index: false } };
export const dynamic = 'force-dynamic';

export default async function EmailPreview({ params }) {
  const { type, slug } = await params;
  const email = loadEmail(type, slug);
  if (!email) notFound();
  const { subject, html } = renderEmail(email, 'preview@example.com');
  return (
    <div style={{ background: '#EBE0D0', padding: '24px 0' }}>
      <p className="narrow small" style={{ marginBottom: 12 }}><strong>Subject:</strong> {subject}{email.preheader ? <> · <strong>Preview text:</strong> {email.preheader}</> : null}</p>
      <iframe title="Email preview" srcDoc={html} style={{ width: '100%', maxWidth: 640, height: 1900, border: 0, display: 'block', margin: '0 auto', background: '#fff' }} />
    </div>
  );
}
