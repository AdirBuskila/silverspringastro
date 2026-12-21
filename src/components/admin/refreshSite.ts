import { refreshPublicPages } from '@/app/admin/actions';

export const REFRESH_DELAYED = 'It was saved, but may take up to an hour to show on the website.';

/** Shows saved changes on the public site at once. Never throws: the change itself is already saved. */
export async function refreshSite(): Promise<boolean> {
  try {
    return await refreshPublicPages();
  } catch (error) {
    console.error('Could not refresh the public pages:', error);
    return false;
  }
}
