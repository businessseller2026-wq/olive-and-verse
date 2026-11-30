import { SITE } from '@/lib/site';

export default function robots() {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/', '/cart', '/thank-you', '/printables/'] }],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
