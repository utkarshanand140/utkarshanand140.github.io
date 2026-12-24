import { getCollection } from 'astro:content';

export const getWork = async () => (await getCollection('work', ({ data }) => !data.draft)).sort((a, b) => a.data.order - b.data.order);
export const getWriting = async () => (await getCollection('writing', ({ data }) => !data.draft)).sort((a, b) => +b.data.date - +a.data.date);

// A project with a page links to it; otherwise to its first link.
export const workHref = (e: Awaited<ReturnType<typeof getWork>>[number]) => (e.body?.trim() ? `/work/${e.id}/` : e.data.links[0]?.href);
export const writingHref = (e: Awaited<ReturnType<typeof getWriting>>[number]) => (e.body?.trim() ? `/writing/${e.id}/` : e.data.elsewhere);
export const day = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
