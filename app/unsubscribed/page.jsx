import Link from 'next/link';

export const metadata = { title: 'Unsubscribed', robots: { index: false } };

export default async function Unsubscribed({ searchParams }) {
  const sp = await searchParams;
  const bad = sp?.status === 'invalid' || sp?.status === 'missing';
  return (
    <section>
      <div className="narrow stack" style={{ paddingTop: 96, paddingBottom: 96, alignItems: 'center', textAlign: 'center' }}>
        <img src="/images/wreath.webp" alt="" style={{ width: 110, height: 106, objectFit: 'contain' }} />
        <h1 className="h-md">{bad ? 'That link didn’t work' : 'You’re unsubscribed'}</h1>
        <p className="muted">
          {bad
            ? 'Please use the unsubscribe link in your most recent email, or write to hello@oliveandverse.com and we’ll remove you.'
            : 'You won’t get any more weekly or welcome emails from Olive and Verse. Order emails for anything you buy will still arrive.'}
        </p>
        <Link href="/" className="btn btn-green">Back to Olive and Verse</Link>
      </div>
    </section>
  );
}
