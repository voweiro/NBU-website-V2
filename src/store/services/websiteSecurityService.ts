import { apiSlice } from '../apiSlice';

type BlockedIp = { id: string; ip: string; reason: string; createdAt: string };
export const websiteSecurityApi = apiSlice.enhanceEndpoints({ addTagTypes: ['WebsiteBlockedIps'] }).injectEndpoints({
  endpoints: builder => ({
    getWebsiteBlockedIps: builder.query<{ entries: BlockedIp[]; enabled: boolean }, void>({
      query: () => '/website-security/blocked-ips',
      providesTags: ['WebsiteBlockedIps'],
    }),
    addWebsiteBlockedIp: builder.mutation<BlockedIp, { ip: string; reason: string }>({
      query: body => ({ url: '/website-security/blocked-ips', method: 'POST', body }),
      invalidatesTags: ['WebsiteBlockedIps'],
    }),
    removeWebsiteBlockedIp: builder.mutation<void, string>({
      query: id => ({ url: '/website-security/blocked-ips/' + encodeURIComponent(id), method: 'DELETE' }),
      invalidatesTags: ['WebsiteBlockedIps'],
    }),
    deleteWebsiteJobApplication: builder.mutation<void, string>({
      query: id => ({ url: '/jobs/admin/applications/' + encodeURIComponent(id), method: 'DELETE' }),
      invalidatesTags: ['JobApplications', 'Jobs'],
    }),
  }),
});
export const { useGetWebsiteBlockedIpsQuery, useAddWebsiteBlockedIpMutation, useRemoveWebsiteBlockedIpMutation, useDeleteWebsiteJobApplicationMutation } = websiteSecurityApi;

export function websiteSecurityError(error: unknown, fallback: string) {
  const err = error as { data?: { error?: unknown } } | undefined;
  return typeof err?.data?.error === 'string' ? err.data.error : fallback;
}
