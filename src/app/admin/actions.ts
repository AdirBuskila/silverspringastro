'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

/** Rebuilds the saved public pages after a photo change. Returns false if it wasn't allowed. */
export async function refreshPublicPages(): Promise<boolean> {
  const supabase = await createClient();
  const { data: isAdmin } = await supabase.rpc('is_site_admin');
  if (isAdmin !== true) return false;

  revalidatePath('/', 'layout');
  return true;
}
