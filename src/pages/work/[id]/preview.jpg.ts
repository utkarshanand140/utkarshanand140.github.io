// Link-preview image of a project: its whole cover photo on its own colour, 1200 x 630.
import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { getWork } from '../../../data/collections';

export async function getStaticPaths() {
  return (await getWork()).filter((e) => e.body?.trim() && e.data.cover).map((e) => ({ params: { id: e.id }, props: { e } }));
}
export const GET: APIRoute = async ({ props }) => {
  const { cover, bg } = props.e.data;
  const jpg = await sharp(cover.fsPath).resize(1200, 630, { fit: 'contain', background: bg }).jpeg({ quality: 82 }).toBuffer();
  return new Response(new Uint8Array(jpg), { headers: { 'Content-Type': 'image/jpeg' } });
};
