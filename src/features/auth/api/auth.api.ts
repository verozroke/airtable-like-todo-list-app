import { baseQuery } from "@/app/base-query";
import { createApi } from "@reduxjs/toolkit/query/react";
import type { User } from "../../../shared/types/user";




type LoginRequest = { email: string; password: string };
type LoginResponse = { user: User; token: string };
type SignUpResponse = { user: User; token: string };
type SignUpRequest = { name: string, email: string; password: string };
type MeResponse = User;



export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery,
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
