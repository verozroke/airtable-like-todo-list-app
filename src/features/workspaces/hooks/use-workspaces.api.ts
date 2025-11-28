import { useCreateWorkspaceMutation, useDeleteWorkspaceMutation, useGetWorkspacesByUserIdQuery, useGetWorkspaceByIdQuery } from "../api/workspaces.api"

export const useWorkspaces = (userId?: number, workspaceId?: number) => {

  const { data: workspaces, isLoading, isError } = useGetWorkspacesByUserIdQuery(userId!, {
    skip: !userId,
  })


  const { data: workspace, isLoading: isWorkspaceLoading, isError: isWorkspaceError } = useGetWorkspaceByIdQuery(workspaceId!, {
    skip: !workspaceId,
  })
  const [createWorkspace, createStatus] = useCreateWorkspaceMutation()
  const [deleteWorkspace] = useDeleteWorkspaceMutation()


  return {
    workspaces,
    isLoading,
    isError,


    workspace,
    isWorkspaceLoading,
    isWorkspaceError,
    createWorkspace,
    createStatus,
    deleteWorkspace
  }
}