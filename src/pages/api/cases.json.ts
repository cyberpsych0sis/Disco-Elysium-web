import { getCollection } from 'astro:content';

export async function GET() {
  const entries = await getCollection('cases');
  const cases = entries.map((entry) => ({
    id: entry.id,
    ...entry.data,
    url: `/cases/${entry.id}`,
  }));

  return new Response(JSON.stringify(cases, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
