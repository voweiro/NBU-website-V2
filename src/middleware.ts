import { NextResponse, type NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  if (process.env.WEBSITE_IP_BLOCKING_ENABLED !== 'true') return NextResponse.next();
  const url = process.env.WEBSITE_IP_CHECK_URL;
  const secret = process.env.WEBSITE_IP_CHECK_SECRET;
  const ip = request.headers.get('x-real-ip');
  if (!url || !secret || secret.length < 32 || !ip || !request.headers.has('x-railway-request-id')) return NextResponse.next();
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'x-nbu-ip-check-secret': secret, 'x-nbu-client-ip': ip },
      cache: 'no-store',
      redirect: 'error',
      signal: AbortSignal.timeout(800),
    });
    if (res.ok && (await res.json()).blocked === true) {
      return new NextResponse('Access denied.', { status: 403, headers: {
        'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'private, no-store',
      } });
    }
  } catch {
    // Preserve public availability; the website API independently enforces the list.
  }
  return NextResponse.next();
}

export const config = {
  runtime: 'nodejs',
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
