export const paths = {
  workspace: (workspaceId: number) => `/workspace/${workspaceId}`,
  project: (workspaceId: number, projectId: number) => `/workspace/${workspaceId}/group/${projectId}`,
  page: (workspaceId: number, projectId: number, pageId: number) =>
    `/workspace/${workspaceId}/group/${projectId}/page/${pageId}`,
}
