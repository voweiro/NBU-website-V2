import { apiSlice } from '../apiSlice';

export interface PrincipalOfficer {
  id: string;
  name: string;
  title: string;
  image: string;
  bio: string[];
  appointments?: string[];
  order: number;
  createdAt: string;
  updatedAt: string;
}

export const officersApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getOfficers: builder.query<PrincipalOfficer[], void>({
      query: () => '/officers',
      providesTags: ['Officers'],
    }),
    getOfficerById: builder.query<PrincipalOfficer, string>({
      query: (id) => `/officers/${id}`,
      providesTags: ['Officers'],
    }),
    createOfficer: builder.mutation<PrincipalOfficer, Partial<PrincipalOfficer>>({
      query: (body) => ({ url: '/officers', method: 'POST', body }),
      invalidatesTags: ['Officers'],
    }),
    updateOfficer: builder.mutation<PrincipalOfficer, { id: string } & Partial<PrincipalOfficer>>({
      query: ({ id, ...body }) => ({ url: `/officers/${id}`, method: 'PUT', body }),
      invalidatesTags: ['Officers'],
    }),
    deleteOfficer: builder.mutation<void, string>({
      query: (id) => ({ url: `/officers/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Officers'],
    }),
  }),
});

export const {
  useGetOfficersQuery,
  useGetOfficerByIdQuery,
  useCreateOfficerMutation,
  useUpdateOfficerMutation,
  useDeleteOfficerMutation,
} = officersApi;
