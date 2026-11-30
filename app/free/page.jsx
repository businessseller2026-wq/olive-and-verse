import { PageBanner } from '@/components/bits';
import FreeLibrary from './FreeLibrary';
import { getPostPrintables } from '@/lib/posts';

export const metadata = { title: 'Free Printables', description: 'Free Bible verse cards, study pages and reading plans.' };

export default function FreePage() {
  const items = getPostPrintables();
  return (
    <>
      <PageBanner crumb="Free Printables" title="Free Printables" sub="Sign up once and get every free printable, plus a weekly verse by email." />
      <FreeLibrary items={items} />
    </>
  );
}
