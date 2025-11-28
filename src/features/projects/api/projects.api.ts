import type { RootState } from "@/app/store";
import type { Project } from "@/shared/types/project";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

type CreateProjectRequest = {
  title: string
  workspace_id: number
}

type UpdateProjectRequest = {
  id?: number
  title?: string
  created_at?: Date
  workspace_id?: number
}

export const projectsApi = createApi({
  reducerPath: "projectsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3000",
    prepareHeaders(headers, { getState }) {
      const token = (getState() as RootState).auth.token;
      if (token) headers.set("Authorization", `Bearer ${token}`);
      return headers;
    }
  }),
  tagTypes: ['Projects'],
  endpoints: builder => ({
    getProjectsByWorkspaceId: builder.query<Project[], number>({
      query: (workspaceId) => `/api/projects/workspace/${workspaceId}`,
      providesTags: (_result, _error, id) => [{ type: "Projects", id }]
    }),


    getProjects: builder.query<Project[], void>({
      query: () => `/api/projects`,
      providesTags: ['Projects']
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
      invalidatesTags: ['Projects']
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
      invalidatesTags: (_result, _error, id) => [{ type: 'Projects', id }],
    }),
  })
})


export const { useCreateProjectMutation, useDeleteProjectMutation, useGetProjectsByWorkspaceIdQuery, useGetProjectByIdQuery, useUpdateProjectMutation } = projectsApi