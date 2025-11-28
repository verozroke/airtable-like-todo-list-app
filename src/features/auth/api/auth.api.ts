import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { RootState } from "../../../app/store";
import type { User } from "../../../shared/types/user";




type LoginRequest = { email: string; password: string };
type LoginResponse = { user: User; token: string };
type SignUpResponse = { user: User; token: string };
type SignUpRequest = { name: string, email: string; password: string };
type MeResponse = User;



export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:3000',
    prepareHeaders(headers, { getState }) {
      const token = (getState() as RootState).auth.token;
      if (token) headers.set('Authorization', `Bearer ${token}`);
      return headers
    },
  }),
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, LoginRequest>({
      query: (body) => ({
        url: '/auth/login',
        method: 'POST',
        body,
      }),
    }),
    signUp: builder.mutation<SignUpResponse, SignUpRequest>({
      query: (body) => ({
        url: '/auth/signup',
        method: 'POST',
        body,
      })
    }),
    me: builder.query<MeResponse, void>({
      query: () => ({
        url: '/auth/me',
        method: 'GET'
      })
    })
  })
})
export const { useLoginMutation, useSignUpMutation, useMeQuery } = authApi