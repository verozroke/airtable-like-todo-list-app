import { useCreateWorkspaceMutation, useDeleteWorkspaceMutation, useGetWorkspacesByUserIdQuery, useGetWorkspaceByIdQuery, useUpdateWorkspaceMutation } from "../api/workspaces.api"

export const useWorkspaces = (userId?: number, workspaceId?: number) => {

  const { data: workspaces, isLoading, isError } = useGetWorkspacesByUserIdQuery(userId!, {
    skip: !userId,
  })


  const { currentData: workspace, isLoading: isWorkspaceLoading, isError: isWorkspaceError } = useGetWorkspaceByIdQuery(workspaceId!, {
    skip: !workspaceId,
  })
  const [createWorkspace, createStatus] = useCreateWorkspaceMutation()
  const [updateWorkspace] = useUpdateWorkspaceMutation()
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
    updateWorkspace,
    deleteWorkspace
  }
}
