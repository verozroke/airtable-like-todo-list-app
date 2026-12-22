import { useAppDispatch, useAppSelector } from "@/app/hooks"
import { usePages } from "@/features/pages/hooks/use-pages"
import { closeDialog } from "@/features/pages/slices/pages.slice"
import { paths } from "@/routes/paths"
import { TitleDialog } from "@/shared/components/title-dialog"
import { useNavigate } from "react-router-dom"

const PageCreateDialog = ({ workspaceId, projectId }: { workspaceId: number, projectId: number }) => {
  const { createPage } = usePages()
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const { isDialogOpen } = useAppSelector(state => state.pages)

  return (
    <TitleDialog
      open={isDialogOpen}
      onClose={() => dispatch(closeDialog())}
      heading="Create page"
      description="A page holds one table of tasks."
      placeholder="My page"
      submitLabel="Create"
      onSubmit={async (title) => {
        const page = await createPage({ title, project_id: projectId }).unwrap()
        navigate(paths.page(workspaceId, projectId, page.id))
      }}
    />
  )
}
export default PageCreateDialog
