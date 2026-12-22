import { useAppDispatch, useAppSelector } from "@/app/hooks"
import { paths } from "@/routes/paths"
import { TitleDialog } from "@/shared/components/title-dialog"
import { useNavigate } from "react-router-dom"
import { useProjects } from "../hooks/use-projects"
import { closeDialog } from "../slices/projects.slice"

const ProjectCreateDialog = ({ workspaceId }: { workspaceId: number }) => {
  const { createProject } = useProjects()
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const { isDialogOpen } = useAppSelector(state => state.projects)

  return (
    <TitleDialog
      open={isDialogOpen}
      onClose={() => dispatch(closeDialog())}
      heading="Create project"
      description="A project groups pages with tasks."
      placeholder="My project"
      submitLabel="Create"
      onSubmit={async (title) => {
        const project = await createProject({ title, workspace_id: workspaceId }).unwrap()
        navigate(paths.project(workspaceId, project.id))
      }}
    />
  )
}
export default ProjectCreateDialog
