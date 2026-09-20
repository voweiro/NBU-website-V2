import { apiSlice } from '../apiSlice';
import type { LibraryContent, LibraryPageRecord } from '@/types/library';
export const libraryApi = apiSlice.injectEndpoints({
  endpoints: builder => ({
    getLibrary: builder.query<LibraryPageRecord, void>({ query: () => '/library', providesTags: ['Library'] }),
    saveLibrary: builder.mutation<LibraryPageRecord, { content: LibraryContent; revision: number }>({
      query: body => ({ url: '/library', method: 'PUT', body }), invalidatesTags: ['Library'],
    }),
  }),
});
export const { useGetLibraryQuery, useSaveLibraryMutation } = libraryApi;
