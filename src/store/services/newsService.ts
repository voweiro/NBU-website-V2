import { apiSlice } from '../apiSlice';

export interface NewsItem {
  id: string;
  title: string;
  slug: string;
  excerpt?: string;
  body: string;
  coverImage?: string;
  isPublished: boolean;
  author: string;
  gallery: string[];
  createdAt: string;
  updatedAt: string;
}

export const newsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getNews: builder.query<NewsItem[], void>({
      query: () => '/news',
      providesTags: ['News'],
    }),
    getNewsBySlug: builder.query<NewsItem, string>({
      query: (slug) => `/news/${slug}`,
      providesTags: ['News'],
    }),
    // Admin: all including unpublished
    getAllNews: builder.query<NewsItem[], void>({
      query: () => '/news/admin/all',
      providesTags: ['News'],
    }),
    getNewsById: builder.query<NewsItem, string>({
      query: (id) => `/news/admin/${id}`,
      providesTags: (result, error, id) => [{ type: 'News', id }],
    }),
    createNews: builder.mutation<NewsItem, Partial<NewsItem>>({
      query: (body) => ({ url: '/news', method: 'POST', body }),
      invalidatesTags: ['News'],
    }),
    updateNews: builder.mutation<NewsItem, { id: string } & Partial<NewsItem>>({
      query: ({ id, ...body }) => ({ url: `/news/${id}`, method: 'PUT', body }),
      invalidatesTags: ['News'],
    }),
    deleteNews: builder.mutation<void, string>({
      query: (id) => ({ url: `/news/${id}`, method: 'DELETE' }),
      invalidatesTags: ['News'],
    }),
  }),
});

export const {
  useGetNewsQuery,
  useGetNewsBySlugQuery,
  useGetAllNewsQuery,
  useGetNewsByIdQuery,
  useCreateNewsMutation,
  useUpdateNewsMutation,
  useDeleteNewsMutation,
} = newsApi;
