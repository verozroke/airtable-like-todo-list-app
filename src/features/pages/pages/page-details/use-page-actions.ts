import { usePages } from "@/features/pages/hooks/use-pages"
import { paths } from "@/routes/paths"
import { useIds } from "@/routes/use-ids"
import type { Page } from "@/shared/types/page"
import { useNavigate } from "react-router-dom"

export const usePageActions = (workspaceId: number, page: Page) => {
  const { pageId } = useIds()
  const { deletePage } = usePages()
  const navigate = useNavigate()
  return {
    /** Deletes the page and, when it is the open one, goes on to the next page of the project. */
    deletePage: async () => {
      await deletePage(page.id).unwrap()
      if (page.id === pageId) navigate(paths.project(workspaceId, page.project_id), { replace: true })
    },
  }
}
