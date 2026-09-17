import { apiSlice } from '../apiSlice';

export interface HeroSlide {
  id: string;
  src: string;
  imageFit?: string;
  imagePosition?: string;
  heading: string;
  subheading: string;
  primaryBtnText: string;
  primaryBtnLink: string;
  secBtnText: string;
  secBtnLink: string;
  order: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export const heroSlidesApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // Public: active slides only
    getHeroSlides: builder.query<HeroSlide[], void>({
      query: () => '/hero-slides',
      providesTags: ['HeroSlides'],
    }),
    // Admin: all slides including inactive
    getAllHeroSlides: builder.query<HeroSlide[], void>({
      query: () => '/hero-slides/all',
      providesTags: ['HeroSlides'],
    }),
    getHeroSlideById: builder.query<HeroSlide, string>({
      query: (id) => `/hero-slides/${id}`,
      providesTags: (result, error, id) => [{ type: 'HeroSlides', id }],
    }),
    createHeroSlide: builder.mutation<HeroSlide, Partial<HeroSlide>>({
      query: (body) => ({ url: '/hero-slides', method: 'POST', body }),
      invalidatesTags: ['HeroSlides'],
    }),
    updateHeroSlide: builder.mutation<HeroSlide, { id: string } & Partial<HeroSlide>>({
      query: ({ id, ...body }) => ({ url: `/hero-slides/${id}`, method: 'PUT', body }),
      invalidatesTags: ['HeroSlides'],
    }),
    deleteHeroSlide: builder.mutation<void, string>({
      query: (id) => ({ url: `/hero-slides/${id}`, method: 'DELETE' }),
      invalidatesTags: ['HeroSlides'],
    }),
    reorderHeroSlides: builder.mutation<void, { orderData: { id: string; order: number }[] }>({
      query: (body) => ({ url: '/hero-slides/reorder', method: 'POST', body }),
      invalidatesTags: ['HeroSlides'],
    }),
  }),
});

export const {
  useGetHeroSlidesQuery,
  useGetAllHeroSlidesQuery,
  useGetHeroSlideByIdQuery,
  useCreateHeroSlideMutation,
  useUpdateHeroSlideMutation,
  useDeleteHeroSlideMutation,
  useReorderHeroSlidesMutation,
} = heroSlidesApi;
