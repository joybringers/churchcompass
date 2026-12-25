import { NextResponse } from 'next/server';

// Shalethe used to be served at churchcompass.elmorilx.com. That address stays attached to this
// project so printed QR codes, bookmarks and emailed links keep working: every page request
// is permanently redirected to the new home, keeping the path and query string.
//
// /api/* is NOT redirected. Payment webhooks (Stripe, and Paystack via the Buru hub) and
// scheduled jobs call the old address directly and do not follow redirects.
const OLD_HOST = 'churchcompass.elmorilx.com';
const NEW_ORIGIN = 'https://shalethe.elmorilx.com';

export function middleware(req) {
  const host = (req.headers.get('host') || '').toLowerCase().split(':')[0];
  if (host === OLD_HOST) {
    const { pathname, search } = req.nextUrl;
    return NextResponse.redirect(`${NEW_ORIGIN}${pathname}${search}`, 308);
  }
  return NextResponse.next();
}

export const config = {
  // Skip API routes and Next.js internals; everything else is a page request.
  matcher: ['/((?!api/|_next/|favicon\\.svg).*)'],
};
