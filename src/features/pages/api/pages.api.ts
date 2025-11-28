import type { RootState } from "@/app/store";
import type { Page } from "@/shared/types/page";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

type CreatePageRequest = {
  title: string
  project_id: number
}

type UpdatePageRequest = {
  id?: number
  title?: string
  created_at?: Date
  project_id?: number
}

export const pagesApi = createApi({
  reducerPath: "pagesApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3000",
    prepareHeaders(headers, { getState }) {
      const token = (getState() as RootState).auth.token;
      if (token) headers.set("Authorization", `Bearer ${token}`);
      return headers;
    }
  }),
  tagTypes: ['Pages'],
  endpoints: builder => ({
    getPagesByProjectId: builder.query<Page[], number>({
      query: (projectId) => `/api/pages/project/${projectId}`,
      providesTags: (_result, _error, id) => [{ type: "Pages", id }]
    }),


    getPages: builder.query<Page[], void>({
      query: () => `/api/pages`,
      providesTags: ['Pages']
    }),

    getPageById: builder.query<Page, number>({
      query: (id) => `/api/pages/${id}`,
      providesTags: (_result, _error, id) => [{ type: "Pages", id }]
    }),

    createPage: builder.mutation<Page, CreatePageRequest>({
      query: (body) => ({
        url: '/api/pages',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Pages']
    }),

    updatePage: builder.mutation<Page, UpdatePageRequest>({
      query: ({ id, ...patch }) => ({
        url: `/api/pages/${id}`,
        method: 'PUT',
        body: patch,
      }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'Pages', id }],
    }),

    deletePage: builder.mutation<{ success: boolean; id: number }, number>({
      query: (id) => ({
        url: `/api/pages/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (_result, _error, id) => [{ type: 'Pages', id }],
    }),
  })
})


export const { useCreatePageMutation, useDeletePageMutation, useGetPagesByProjectIdQuery, useGetPageByIdQuery, useUpdatePageMutation } = pagesApi