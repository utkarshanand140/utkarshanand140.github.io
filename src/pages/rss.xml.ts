// Feed of the articles, for feed readers.
import type { APIRoute } from 'astro';
import { getWriting, writingHref } from '../data/collections';

const safe = (s: string) => s.replace(/[<>&'"]/g, (c) => `&#${c.charCodeAt(0)};`);
export const GET: APIRoute = async ({ site }) => {
  const items = (await getWriting()).map((e) => {
    const url = new URL(writingHref(e), site).href;
    return `<item><title>${safe(e.data.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${e.data.date.toUTCString()}</pubDate><description>${safe(e.data.summary)}</description></item>`;
  });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Utkarsh Anand</title><link>${site}</link><atom:link href="${new URL('rss.xml', site)}" rel="self" type="application/rss+xml" /><description>Articles by Utkarsh Anand</description><language>en</language>
${items.join('\n')}
</channel></rss>`, { headers: { 'Content-Type': 'application/xml' } });
};
