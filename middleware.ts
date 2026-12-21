import { updateSession } from '@/lib/supabase/middleware';
import { type NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  return await updateSession(request);
}

// Only the admin area needs a session. Public pages are served from the cache.
export const config = {
  matcher: ['/admin/:path*'],
};
