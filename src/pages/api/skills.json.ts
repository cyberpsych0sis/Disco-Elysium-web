import skills from '../../data/skills.json';

export function GET() {
  return new Response(JSON.stringify(skills, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
