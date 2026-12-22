import { baseQuery } from "@/app/base-query";
import type { Project } from "@/shared/types/project";
import { createApi } from "@reduxjs/toolkit/query/react";

type CreateProjectRequest = {
  title: string
  workspace_id: number
}

type UpdateProjectRequest = {
  id: number
  title?: string
  workspace_id?: number
}

// A list depends on every item in it and on "LIST", which changes when items appear or go away.
const listTags = (result: Project[] | undefined) => [
  { type: 'Projects' as const, id: 'LIST' },
  ...(result ?? []).map(({ id }) => ({ type: 'Projects' as const, id })),
]

export const projectsApi = createApi({
  reducerPath: "projectsApi",
  baseQuery,
  tagTypes: ['Projects'],
  endpoints: builder => ({
    getProjectsByWorkspaceId: builder.query<Project[], number>({
      query: (workspaceId) => `/api/projects/workspace/${workspaceId}`,
      providesTags: listTags
    }),

    getProjects: builder.query<Project[], void>({
      query: () => `/api/projects`,
      providesTags: listTags
    }),

    getProjectById: builder.query<Project, number>({
      query: (id) => `/api/projects/${id}`,
      providesTags: (_result, _error, id) => [{ type: "Projects", id }]
    }),

    createProject: builder.mutation<Project, CreateProjectRequest>({
      query: (body) => ({
        url: '/api/projects',
        method: 'POST',
        body,
      }),
      invalidatesTags: [{ type: 'Projects', id: 'LIST' }]
    }),

    updateProject: builder.mutation<Project, UpdateProjectRequest>({
      query: ({ id, ...patch }) => ({
        url: `/api/projects/${id}`,
        method: 'PUT',
        body: patch,
      }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'Projects', id }],
    }),

    deleteProject: builder.mutation<{ success: boolean; id: number }, number>({
      query: (id) => ({
        url: `/api/projects/${id}`,
        method: 'DELETE',
      }),
      // not the item itself: asking the server for it again would only bring a 404
      invalidatesTags: [{ type: 'Projects', id: 'LIST' }],
    }),
  })
})


export const { useCreateProjectMutation, useDeleteProjectMutation, useGetProjectsByWorkspaceIdQuery, useGetProjectByIdQuery, useUpdateProjectMutation } = projectsApi
