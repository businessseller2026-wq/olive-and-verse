'use client';
import { useEffect, useState } from 'react';
import SignupForm from './SignupForm';

const KEY = 'ov-free-unlocked';

// Free printable box at the end of a blog post. The download link shows after email sign-up.
export default function PostPrintable({ title, url, slug }) {
  const [unlocked, setUnlocked] = useState(false);
  useEffect(() => {
    try { if (localStorage.getItem(KEY) === '1') setUnlocked(true); } catch {}
  }, []);
  const onSuccess = () => {
    setUnlocked(true);
    try { localStorage.setItem(KEY, '1'); } catch {}
  };

  return (
    <section className="bg-green" aria-labelledby={`printable-${slug}`}>
      <div className="wrap grid cols-auto-340" style={{ paddingTop: 72, paddingBottom: 72, gap: 40, alignItems: 'center' }}>
        <div className="stack">
          <p className="eyebrow">Free printable</p>
          <h2 id={`printable-${slug}`} style={{ fontSize: 36, lineHeight: 1.15 }}>{title}</h2>
          <p style={{ fontSize: 17, lineHeight: 1.6, color: '#E8E0D0' }}>
            Use it alongside this article to record observations, reflect on both readings and plan a practical response.
          </p>
        </div>
        {unlocked ? (
          <div className="stack" role="status">
            <a href={url} className="btn btn-gold" style={{ alignSelf: 'flex-start', minHeight: 52, fontSize: 17 }} target="_blank" rel="noopener noreferrer" download>
              Download the free PDF
            </a>
            <p style={{ color: '#E8E0D0', fontSize: 15 }}>We&apos;ve also emailed you the link.</p>
          </div>
        ) : (
          <div className="stack" style={{ gap: 8 }}>
            <SignupForm source={`post-${slug}`} printable={url} onSuccess={onSuccess} buttonLabel="Get the free printable" />
            <p style={{ color: '#E8E0D0', fontSize: 14 }}>Already on the list? Enter your email again to get this printable.<br />New here? You&apos;ll join the Olive and Verse email list. Unsubscribe any time.</p>
          </div>
        )}
      </div>
    </section>
  );
}
