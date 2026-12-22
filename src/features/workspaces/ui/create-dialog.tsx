import { useAppDispatch, useAppSelector } from "@/app/hooks"
import { useAuth } from "@/features/auth/hooks/use-auth"
import { paths } from "@/routes/paths"
import { TitleDialog } from "@/shared/components/title-dialog"
import type { User } from "@/shared/types/user"
import { useNavigate } from "react-router-dom"
import { useWorkspaces } from "../hooks/use-workspaces.api"
import { closeDialog } from "../slices/workspaces.slice"

const WorkspaceCreateDialog = () => {
  const { createWorkspace } = useWorkspaces()
  const { user } = useAuth()
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const { isDialogOpen } = useAppSelector(state => state.workspaces)

  return (
    <TitleDialog
      open={isDialogOpen}
      onClose={() => dispatch(closeDialog())}
      heading="Create workspace"
      description="A workspace keeps the projects of one team or topic together."
      placeholder="My workspace"
      submitLabel="Create"
      onSubmit={async (title) => {
        const workspace = await createWorkspace({ title, user_id: (user as User).id }).unwrap()
        navigate(paths.workspace(workspace.id))
      }}
    />
  )
}

export default WorkspaceCreateDialog
