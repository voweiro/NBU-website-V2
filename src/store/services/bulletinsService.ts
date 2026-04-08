import { apiSlice } from '../apiSlice';

export interface Bulletin {
  id: string;
  title: string;
  month: string;
  description: string;
  url: string;
  image: string;
  createdAt: string;
  updatedAt: string;
}

export const bulletinsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getBulletins: builder.query<Bulletin[], void>({
      query: () => '/bulletins',
      providesTags: ['Bulletins'],
    }),
    getBulletinById: builder.query<Bulletin, string>({
      query: (id) => `/bulletins/${id}`,
      providesTags: (result, error, id) => [{ type: 'Bulletins', id }],
    }),
    createBulletin: builder.mutation<Bulletin, Partial<Bulletin>>({
      query: (body) => ({ url: '/bulletins', method: 'POST', body }),
      invalidatesTags: ['Bulletins'],
    }),
    updateBulletin: builder.mutation<Bulletin, { id: string } & Partial<Bulletin>>({
      query: ({ id, ...body }) => ({ url: `/bulletins/${id}`, method: 'PUT', body }),
      invalidatesTags: ['Bulletins'],
    }),
    deleteBulletin: builder.mutation<void, string>({
      query: (id) => ({ url: `/bulletins/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Bulletins'],
    }),
  }),
});

export const {
  useGetBulletinsQuery,
  useGetBulletinByIdQuery,
  useCreateBulletinMutation,
  useUpdateBulletinMutation,
  useDeleteBulletinMutation,
} = bulletinsApi;
