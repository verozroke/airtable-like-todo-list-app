import type { RootState } from "@/app/store";
import type { Workspace } from "@/shared/types/workspace";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

type CreateWorkspaceRequest = {
  title: string
  user_id: number
}

type UpdateWorkspaceRequest = {
  id?: number
  title?: string
  created_at?: Date
  user_id?: number
}


export const workspacesApi = createApi({
  reducerPath: "workspacesApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3000",
    prepareHeaders(headers, { getState }) {
      const token = (getState() as RootState).auth.token;
      if (token) headers.set("Authorization", `Bearer ${token}`);
      return headers;
    }
  }),
  tagTypes: ['Workspaces'],
  endpoints: builder => ({
    getWorkspacesByUserId: builder.query<Workspace[], number>({
      query: (userId) => `/api/workspaces/user/${userId}`,
      providesTags: (_result, _error, id) => [{ type: "Workspaces", id }]
    }),


    getWorkspaces: builder.query<Workspace[], void>({
      query: () => `/api/workspaces`,
      providesTags: ['Workspaces']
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
      invalidatesTags: ['Workspaces']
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
      invalidatesTags: (_result, _error, id) => [{ type: 'Workspaces', id }],
    }),
  })
})


export const { useCreateWorkspaceMutation, useDeleteWorkspaceMutation, useGetWorkspacesByUserIdQuery, useGetWorkspaceByIdQuery } = workspacesApi