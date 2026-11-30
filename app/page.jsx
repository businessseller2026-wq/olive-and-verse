import Link from 'next/link';
import { Divider, Cover, SignupBand, PSALM_119_105 } from '@/components/bits';
import { FEATURED_TITLES } from '@/data/products';
import { getAllPosts, formatDate } from '@/lib/posts';
import { SITE } from '@/lib/site';

export default function Home() {
  const featured = FEATURED_TITLES.slice(0, 4);
  const posts = getAllPosts().slice(0, 3);
  return (
    <>
      <section className="hero bg-green">
        <div className="corner" aria-hidden="true" style={{ left: -20, top: -10, transform: 'scaleX(-1) rotate(8deg)' }} />
        <div className="corner" aria-hidden="true" style={{ right: -20, top: -10, transform: 'rotate(-8deg)' }} />
        <div className="corner" aria-hidden="true" style={{ left: -20, bottom: -20, transform: 'scale(-1,-1) rotate(-8deg)' }} />
        <div className="corner" aria-hidden="true" style={{ right: -20, bottom: -20, transform: 'scaleY(-1) rotate(8deg)' }} />
        <div className="hero-inner">
          <img src="/images/wreath.webp" alt="Olive and Verse logo: olive wreath with a gold cross" style={{ width: 230, height: 223, objectFit: 'contain' }} />
          <h1 className="h-xl">{SITE.name}</h1>
          <p style={{ fontSize: 28, color: '#EDE3D2' }}>{SITE.tagline}</p>
          <Divider />
          <p style={{ fontSize: 18, lineHeight: 1.6, color: 'var(--on-green-2)', maxWidth: 540 }}>
            Bible study journals, printable verse cards and devotional resources for women, men, kids and families.
          </p>
          <div className="row" style={{ justifyContent: 'center', marginTop: 6 }}>
            <Link href="/shop" className="btn btn-gold">Shop printables</Link>
            <Link href="/free" className="btn btn-outline-light">Free printables</Link>
          </div>
        </div>
      </section>

      <section className="bg-cream">
        <div className="narrow stack" style={{ paddingTop: 88, paddingBottom: 88, textAlign: 'center', alignItems: 'center', gap: 18 }}>
          <p style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 34, lineHeight: 1.35 }}>“{PSALM_119_105.kjv}”</p>
          <p style={{ fontSize: 17, color: 'var(--muted-2)' }}>{PSALM_119_105.web}</p>
          <p className="eyebrow">{PSALM_119_105.reference} · KJV &amp; WEB</p>
        </div>
      </section>

      <section className="bg-cream border-top">
        <div className="wrap section stack" style={{ gap: 40 }}>
          <div className="stack" style={{ gap: 10 }}>
            <p className="eyebrow">The shop</p>
            <h2 className="h-md">Find what you need</h2>
          </div>
          <div className="grid" style={{ gap: 24, gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
            <Link href="/shop" className="card">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#5E6140" strokeWidth="1.4" aria-hidden="true"><path d="M7 3h7l5 5v13H7z" /><path d="M14 3v5h5" /><path d="M10 13h6M10 17h6" /></svg>
              <h3 className="h-sm">Shop printable studies</h3>
              <p className="muted">Instant-download Bible studies, journals and workbooks to print at home. US Letter size.</p>
              <span style={{ fontWeight: 600, color: 'var(--green)' }}>Shop all studies →</span>
            </Link>
            <Link href="/books" className="card">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#5E6140" strokeWidth="1.4" aria-hidden="true"><path d="M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4z" /><path d="M20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z" /></svg>
              <h3 className="h-sm">Browse by series</h3>
              <p className="muted">New and Old Testament studies, the teaching of Jesus, topical studies and journals.</p>
              <span style={{ fontWeight: 600, color: 'var(--green)' }}>See every series →</span>
            </Link>
            <Link href="/free" className="card">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#5E6140" strokeWidth="1.4" aria-hidden="true"><path d="M12 3v12" /><path d="M7 10l5 5 5-5" /><path d="M5 21h14" /></svg>
              <h3 className="h-sm">Free printables</h3>
              <p className="muted">Fifteen free worksheets that go with our blog posts. Sign up once to get them all.</p>
              <span style={{ fontWeight: 600, color: 'var(--green)' }}>Get the free printables →</span>
            </Link>
            <div className="card dashed">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#5E6140" strokeWidth="1.4" aria-hidden="true"><path d="M5 8h11v8a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" /><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16" /></svg>
              <h3 className="h-sm">Shirts &amp; Mugs</h3>
              <p className="muted">Verse apparel and gifts, printed to order.</p>
              <span className="eyebrow">Coming soon</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-linen">
        <div className="wrap section stack" style={{ gap: 40 }}>
          <div className="between">
            <div className="stack" style={{ gap: 10 }}>
              <p className="eyebrow">Bible studies</p>
              <h2 className="h-md">Featured studies</h2>
            </div>
            <Link href="/shop" style={{ fontWeight: 600 }}>Shop all studies →</Link>
          </div>
          <div className="grid cols-auto-240" style={{ gap: 28 }}>
            {featured.map((t) => (
              <article key={t.slug} className="stack">
                <Cover name={t.name} image={t.image} />
                <h3 style={{ fontSize: 20 }}>{t.name}</h3>
                <p className="muted" style={{ fontSize: 15 }}>{t.forWho}</p>
                <div className="row" style={{ gap: 10 }}>
                  <span style={{ fontWeight: 600 }}>{t.price != null ? `$${(t.price / 100).toFixed(2)}` : ''}</span>
                  <Link href={`/shop/${t.slug}`} className="btn btn-green btn-sm">View the printable</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {posts.length > 0 && (
        <section className="bg-cream">
          <div className="wrap section stack" style={{ gap: 40 }}>
            <div className="between">
              <div className="stack" style={{ gap: 10 }}>
                <p className="eyebrow">From the blog</p>
                <h2 className="h-md">Study and reflect</h2>
              </div>
              <Link href="/blog" style={{ fontWeight: 600 }}>All posts →</Link>
            </div>
            <div className="grid cols-auto-300">
              {posts.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="post-card">
                  <div className="img-ph" style={{ aspectRatio: '1200 / 630' }}>{p.image ? <img src={p.image} alt="" loading="lazy" /> : 'Olive and Verse'}</div>
                  <p className="eyebrow" style={{ fontSize: 12 }}>{p.category}</p>
                  <h3 style={{ fontSize: 24, lineHeight: 1.3 }}>{p.title}</h3>
                  <p className="small">{formatDate(p.date)}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <SignupBand source="home" />
    </>
  );
}
