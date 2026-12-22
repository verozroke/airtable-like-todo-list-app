import { baseQuery } from "@/app/base-query";
import type { Workspace } from "@/shared/types/workspace";
import { createApi } from "@reduxjs/toolkit/query/react";

type CreateWorkspaceRequest = {
  title: string
  user_id: number
}

type UpdateWorkspaceRequest = {
  id: number
  title?: string
  user_id?: number
}


// A list depends on every item in it and on "LIST", which changes when items appear or go away.
const listTags = (result: Workspace[] | undefined) => [
  { type: 'Workspaces' as const, id: 'LIST' },
  ...(result ?? []).map(({ id }) => ({ type: 'Workspaces' as const, id })),
]

export const workspacesApi = createApi({
  reducerPath: "workspacesApi",
  baseQuery,
  tagTypes: ['Workspaces'],
  endpoints: builder => ({
    getWorkspacesByUserId: builder.query<Workspace[], number>({
      query: (userId) => `/api/workspaces/user/${userId}`,
      providesTags: listTags
    }),

    getWorkspaces: builder.query<Workspace[], void>({
      query: () => `/api/workspaces`,
      providesTags: listTags
    }),

    getWorkspaceById: builder.query<Workspace, number>({
      query: (id) => `/api/workspaces/${id}`,
      providesTags: (_result, _error, id) => [{ type: "Workspaces", id }]
    }),

    createWorkspace: builder.mutation<Workspace, CreateWorkspaceRequest>({
      query: (body) => ({
        url: '/api/workspaces',
        method: 'POST',
        body,
      }),
      invalidatesTags: [{ type: 'Workspaces', id: 'LIST' }]
    }),

    updateWorkspace: builder.mutation<Workspace, UpdateWorkspaceRequest>({
      query: ({ id, ...patch }) => ({
        url: `/api/workspaces/${id}`,
        method: 'PUT',
        body: patch,
      }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'Workspaces', id }],
    }),

    deleteWorkspace: builder.mutation<{ success: boolean; id: number }, number>({
      query: (id) => ({
        url: `/api/workspaces/${id}`,
        method: 'DELETE',
      }),
      // not the item itself: asking the server for it again would only bring a 404
      invalidatesTags: [{ type: 'Workspaces', id: 'LIST' }],
    }),
  })
})


export const { useCreateWorkspaceMutation, useDeleteWorkspaceMutation, useGetWorkspacesByUserIdQuery, useGetWorkspaceByIdQuery, useUpdateWorkspaceMutation } = workspacesApi
