import { baseQuery } from "@/app/base-query";
import type { Page } from "@/shared/types/page";
import { createApi } from "@reduxjs/toolkit/query/react";

type CreatePageRequest = {
  title: string
  project_id: number
}

type UpdatePageRequest = {
  id: number
  title?: string
  project_id?: number
}

// A list depends on every item in it and on "LIST", which changes when items appear or go away.
const listTags = (result: Page[] | undefined) => [
  { type: 'Pages' as const, id: 'LIST' },
  ...(result ?? []).map(({ id }) => ({ type: 'Pages' as const, id })),
]

export const pagesApi = createApi({
  reducerPath: "pagesApi",
  baseQuery,
  tagTypes: ['Pages'],
  endpoints: builder => ({
    getPagesByProjectId: builder.query<Page[], number>({
      query: (projectId) => `/api/pages/project/${projectId}`,
      providesTags: listTags
    }),

    getPages: builder.query<Page[], void>({
      query: () => `/api/pages`,
      providesTags: listTags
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
      invalidatesTags: [{ type: 'Pages', id: 'LIST' }]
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
      // not the item itself: asking the server for it again would only bring a 404
      invalidatesTags: [{ type: 'Pages', id: 'LIST' }],
    }),
  })
})


export const { useCreatePageMutation, useDeletePageMutation, useGetPagesByProjectIdQuery, useGetPageByIdQuery, useUpdatePageMutation } = pagesApi
