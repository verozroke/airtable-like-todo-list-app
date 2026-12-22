import { useCreatePageMutation, useDeletePageMutation, useGetPageByIdQuery, useGetPagesByProjectIdQuery, useUpdatePageMutation } from "../api/pages.api"

export const usePages = (projectId?: number, pageId?: number) => {

  const { currentData: pages, isLoading, isError } = useGetPagesByProjectIdQuery(projectId!, {
    skip: !projectId,
  })

  const { currentData: page, isLoading: isPageLoading, isError: isPageError } = useGetPageByIdQuery(pageId!, {
    skip: !pageId,
  })

  const [createPage, createStatus] = useCreatePageMutation()
  const [updatePage] = useUpdatePageMutation()
  const [deletePage] = useDeletePageMutation()

  return {
    pages,
    isLoading,
    isError,

    page,
    isPageLoading,
    isPageError,

    createPage,
    createStatus,
    updatePage,
    deletePage,
  }
}