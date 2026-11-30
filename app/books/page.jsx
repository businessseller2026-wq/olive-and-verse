import Link from 'next/link';
import { PageBanner, Cover } from '@/components/bits';
import { SERIES, VISIBLE_TITLES as TITLES } from '@/data/products';
import { formatPrice } from '@/lib/site';

export const metadata = { title: 'Browse by series', description: 'Olive and Verse Bible studies, journals and workbooks, grouped by series.' };

export default function Books() {
  return (
    <>
      <PageBanner crumb="Books" title="Browse by series" sub="Every Olive and Verse study, grouped by series. Each one is a printable you can download today." />
      <section>
        <div className="wrap" style={{ paddingTop: 24 }}>
          <nav aria-label="Jump to series" className="row" style={{ gap: 10, padding: '16px 0', borderBottom: '1px solid var(--line)' }}>
            {SERIES.map((s) => <a key={s.id} href={`#${s.id}`} className="pill">{s.name}</a>)}
          </nav>
        </div>
        <div className="wrap stack" style={{ paddingTop: 32, paddingBottom: 88, gap: 56 }}>
          {SERIES.map((s) => {
            const books = TITLES.filter((t) => t.series === s.id);
            if (!books.length) return null;
            return (
              <div key={s.id} id={s.id} className="stack" style={{ gap: 22, scrollMarginTop: 90 }}>
                <div className="stack" style={{ gap: 6 }}>
                  <h2 style={{ fontSize: 34 }}>{s.name}</h2>
                  <p className="muted">{s.desc} {books.length} {books.length === 1 ? 'study' : 'studies'}.</p>
                </div>
                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: '32px 24px' }}>
                  {books.map((b) => (
                    <Link key={b.slug} href={`/shop/${b.slug}`} className="post-card" style={{ gap: 10 }}>
                      <Cover name={b.name} image={b.image} />
                      <h3 style={{ fontSize: 18, lineHeight: 1.3 }}>{b.name}</h3>
                      <p className="small">{b.kicker}</p>
                      <p style={{ fontWeight: 600 }}>{formatPrice(b.price) || 'Price coming soon'}</p>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
