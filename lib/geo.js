// Visitor country from Vercel's edge header (derived from the visitor's IP address).
// Cannot be changed from the visitor's browser or computer settings. '' when unknown (e.g. local dev).
export function visitorCountry(req) {
  const c = req.headers.get('x-vercel-ip-country');
  return c && /^[A-Za-z]{2}$/.test(c) ? c.toUpperCase() : '';
}
