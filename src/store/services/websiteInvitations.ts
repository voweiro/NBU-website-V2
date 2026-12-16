import { apiSlice } from '../apiSlice';
import { useAppSelector } from '../hooks';

export interface Invitation {
  id: string;
  name: string;
  title: string;
  email: string;
  expiresAt: string;
  status: 'PENDING' | 'ACCEPTED' | 'REVOKED' | 'EXPIRED';
}

const api = apiSlice.injectEndpoints({
  endpoints: build => ({
    websiteRole: build.query<{ user: { role: string } }, string>({
      query: () => ({ url: '/auth/me', cache: 'no-store' }),
      keepUnusedDataFor: 0,
    }),
    websiteInvitations: build.query<{ invitations: Invitation[] }, string>({
      query: () => ({ url: '/admin/invitations', cache: 'no-store' }),
      keepUnusedDataFor: 0,
    }),
    // Do not store step-up passwords in Redux: these writes use an isolated fetch.
  }),
});
export const { useWebsiteInvitationsQuery } = api;

export function useWebsiteRole() {
  const token = useAppSelector(s => s.auth.token);
  const { currentData, isError, isFetching, refetch } = api.useWebsiteRoleQuery(token ?? '', {
    skip: !token, refetchOnMountOrArgChange: true,
  });
  return { token, role: !isError && currentData?.user?.role, isError, isFetching, refetch };
}

export async function postInvitation(path: string, body: Record<string, string>, session?: string) {
  const base = process.env.NEXT_PUBLIC_API_URL;
  if (!base) throw new Error('The website API is unavailable.');
  let response: Response;
  try {
    response = await fetch(base.replace(/\/$/, '') + path, {
      method: 'POST', cache: 'no-store', credentials: 'omit', redirect: 'error',
      headers: { 'Content-Type': 'application/json', ...(session ? { Authorization: 'Bearer ' + session } : {}) },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error('Could not reach the website. Try again.');
  }
  if (response.ok) return;
  if (response.status === 429) throw new Error('Too many attempts. Wait a moment and try again.');
  const result = await response.json().catch(() => null);
  const detail = typeof result?.error === 'string' ? result.error : '';
  throw new Error(detail || 'Could not complete the request.');
}
