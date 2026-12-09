import thoughts from '../../data/thoughts.json';

export function GET() {
  return new Response(JSON.stringify(thoughts, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
