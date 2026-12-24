import { getCollection, type CollectionEntry } from 'astro:content';

// Drafts show in the local preview only, never in the built site.
const visible = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;

export const getWork = async () => {
  const all = await getCollection('work', visible);
  // Comments don't count: the template's own help text says TODO.
  const unfinished = all.find((e) => !e.data.draft && /\bTODO\b/.test(JSON.stringify(e.data) + e.body?.replace(/\{\/\*[^]*?\*\/\}/g, '')));
  if (unfinished) throw new Error(`${unfinished.filePath} still contains TODO. Replace or delete it, or set "draft: true".`);
  return all.sort((a, b) => b.data.order - a.data.order);
};
export const getWriting = async () => (await getCollection('writing', visible)).sort((a, b) => +b.data.date - +a.data.date);

// "RWTH Aachen University, 2026, in progress"
export const workMeta = ({ data: d }: CollectionEntry<'work'>) =>
  [d.org, d.year, d.status === 'in-progress' && 'in progress', d.draft && 'draft, only you can see this'].filter(Boolean).join(', ');
// A project with a page links to it; otherwise to its first link.
export const workHref = (e: Awaited<ReturnType<typeof getWork>>[number]) => (e.body?.trim() ? `/work/${e.id}/` : e.data.links[0]?.href);
export const writingHref = (e: { id: string }) => `/writing/${e.id}/`;
export const day = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
