// Olive and Verse catalog.
//
// The books themselves live in data/books.json (one entry per book):
//   price / groupPrice / paperbackPrice: in cents (499 = $4.99)
//   image: cover image under /public
//   file:  the printable PDF's path inside the private Supabase Storage bucket "downloads"
//   amazonUrl (optional): add the paperback's Amazon link to show a "Buy on Amazon" button
//   featured (optional): true to show it on the home page
//   hidden (optional): true to keep it off the shop
import BOOKS from './books.json';

export const SERIES = [
  { id: 'nt', name: 'New Testament studies', desc: 'Guided studies through books of the New Testament.' },
  { id: 'ot', name: 'Old Testament studies', desc: 'Guided studies through books of the Old Testament.' },
  { id: 'jesus', name: 'The life and teaching of Jesus', desc: 'Parables, miracles, the Sermon on the Mount and the I Am sayings.' },
  { id: 'topical', name: 'Topical studies', desc: 'Short studies on faith, gratitude, prayer and hard seasons.' },
  { id: 'journals', name: 'Journals & workbooks', desc: 'SOAP, prayer, Scripture writing, verse mapping and planning.' },
  { id: 'people', name: 'People of the Bible', desc: 'Twelve-week studies of men and women in Scripture.' },
];

export const AUDIENCES = ['Women', 'Men', 'Everyone'];

const FEATURED = ['soap-bible-study-journal', '21-days-in-james', 'praying-through-the-psalms', 'women-of-the-bible'];

const title = (o) => ({
  amazonUrl: null,
  image: null,
  printable: true,
  paperback: true,
  featured: false,
  hidden: false,
  summary: '',
  ...o,
});

export const TITLES = [
  ...BOOKS.map((b) =>
    title({
      ...b,
      featured: b.featured ?? FEATURED.includes(b.slug),
      inside: `${b.pages} printable pages (US Letter, 8.5 × 11 in). ${b.forWho}.`,
      files: { personal: [b.file], group: [b.file] },
    })
  ),
  // Hidden $1 item for testing checkout. Not shown in the shop, books or sitemap.
  // Delete this entry once you switch Stripe to live mode.
  title({ slug: 'test-checkout', name: 'Test Checkout Item', series: 'topical', audience: ['Everyone'], hidden: true, paperback: false,
    price: 100, groupPrice: 200, summary: 'Hidden test item for checking checkout and downloads.', inside: 'One test PDF.',
    files: { personal: ['test/test-download.pdf'], group: ['test/test-download.pdf'] } }),
];

export const FEATURED_TITLES = FEATURED.map((s) => TITLES.find((t) => t.slug === s)).filter(Boolean);

export const BUNDLES = [];

// Everything sold as a download on this site (printables + bundles)
export function getSellable(slug) {
  const t = TITLES.find((x) => x.slug === slug && x.printable);
  if (t) return { ...t, kind: 'printable' };
  const b = BUNDLES.find((x) => x.slug === slug);
  if (b) return { ...b, kind: 'bundle' };
  return null;
}

export function allSellableSlugs() {
  return [...TITLES.filter((t) => t.printable).map((t) => t.slug), ...BUNDLES.map((b) => b.slug)];
}

export function publicSellableSlugs() {
  return [...TITLES.filter((t) => t.printable && !t.hidden).map((t) => t.slug), ...BUNDLES.map((b) => b.slug)];
}

export const VISIBLE_TITLES = TITLES.filter((t) => !t.hidden);

// Cards for the Shop page
export function shopItems() {
  const items = [];
  for (const t of TITLES) {
    if (t.hidden) continue;
    if (t.printable) items.push({ key: `${t.slug}-p`, slug: t.slug, name: t.name, type: 'Printable download', series: t.series, audience: t.audience, sub: `Printable · ${t.pages} pages · US Letter`, price: t.price, image: t.image, href: `/shop/${t.slug}` });
    if (t.paperback && t.amazonUrl) items.push({ key: `${t.slug}-b`, slug: t.slug, name: t.name, type: 'Paperback (Amazon)', series: t.series, audience: t.audience, sub: '6 × 9 paperback', price: null, image: t.image, href: t.amazonUrl || `/books#${t.series}`, external: !!t.amazonUrl });
  }
  for (const b of BUNDLES) items.push({ key: `${b.slug}-x`, slug: b.slug, name: b.name, type: 'Bundles', series: b.series, audience: b.audience, sub: 'Printable bundle', price: b.price, image: b.image, href: `/shop/${b.slug}` });
  // Featured books first, then the rest in series order
  return items.sort((a, b) => (FEATURED.includes(b.slug) ? 1 : 0) - (FEATURED.includes(a.slug) ? 1 : 0));
}

export const LICENSES = {
  personal: { name: 'Personal use', desc: 'For you and your household' },
  group: { name: 'Church & Group', desc: 'Print copies for one church or study group' },
};
