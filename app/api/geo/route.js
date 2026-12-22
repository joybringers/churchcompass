import { NextResponse } from 'next/server';
import { visitorCountry } from '@/lib/geo';

// Which country is the visitor in? Taken from Vercel's edge header (derived from the visitor's
// IP address), the same signal the ELMORIL site uses. A visitor cannot change it from their own
// browser or computer settings. Never cached, because the answer differs per visitor.
export const dynamic = 'force-dynamic';

export async function GET(req) {
  const country = visitorCountry(req);
  return NextResponse.json(
    { country, isNigeria: country === 'NG' },
    { headers: { 'Cache-Control': 'private, no-store' } }
  );
}
