import { useCreateProjectMutation, useDeleteProjectMutation, useGetProjectByIdQuery, useGetProjectsByWorkspaceIdQuery, useUpdateProjectMutation, } from "../api/projects.api"

export const useProjects = (workspaceId?: number, projectId?: number,) => {


  const { currentData: projects, isLoading, isError } = useGetProjectsByWorkspaceIdQuery(workspaceId!, {
    skip: !workspaceId,
  })

  const { currentData: project, isLoading: isProjectLoading, isError: isProjectError } = useGetProjectByIdQuery(projectId!, {
    skip: !projectId,
  })


  const [createProject, createStatus] = useCreateProjectMutation()
  const [updateProject] = useUpdateProjectMutation()
  const [deleteProject] = useDeleteProjectMutation()

  return {
    projects,
    isLoading,
    isError,

    project,
    isProjectLoading,
    isProjectError,

    createProject,
    createStatus,
    updateProject,
    deleteProject,
  }
}