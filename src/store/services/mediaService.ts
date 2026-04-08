import { apiSlice } from '../apiSlice';

export interface MediaItem {
  id: string;
  filename: string;
  url: string;
  mimetype: string;
  size: number;
  key: string;
  createdAt: string;
}

export const mediaApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getMedia: builder.query<MediaItem[], void>({
      query: () => '/media',
      providesTags: ['Media'],
    }),
    uploadMedia: builder.mutation<MediaItem, FormData>({
      query: (formData) => ({
        url: '/media/upload',
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: ['Media'],
    }),
  }),
});

export const { useGetMediaQuery, useUploadMediaMutation } = mediaApi;
