import characters from '../../data/characters.json';

export function GET() {
  return new Response(JSON.stringify(characters, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
