import { apiSlice } from '../apiSlice';
import { setCredentials } from '../authSlice';

export const authApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<{ token: string; user: { id: string; name: string; email: string; role: string } }, { email: string; password: string }>({
      query: (credentials) => ({
        url: '/auth/login',
        method: 'POST',
        body: credentials,
      }),
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled;
        dispatch(setCredentials({ token: data.token, user: data.user }));
      },
    }),
    setup: builder.mutation<{ user: { id: string; name: string; email: string; role: string } }, { email: string; password: string; name?: string }>({
      query: (body) => ({
        url: '/auth/setup',
        method: 'POST',
        body,
      }),
    }),
  }),
});

export const { useLoginMutation, useSetupMutation } = authApi;
