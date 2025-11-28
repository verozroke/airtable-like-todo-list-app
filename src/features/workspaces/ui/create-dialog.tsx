import { Button } from "@/shared/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/shared/ui/dialog"
import { Input } from "@/shared/ui/input"
import { Label } from "@/shared/ui/label"
import { Plus, X } from "lucide-react"
import { useWorkspaces } from "../hooks/use-workspaces.api"
import { useAuth } from "@/features/auth/hooks/use-auth"
import type { User } from "@/shared/types/user"
import { Spinner } from "@/shared/ui/spinner"
import { useState } from "react"
import { useAppDispatch, useAppSelector } from "@/app/hooks"
import { closeDialog, setSelectedWorkspace } from "../slices/workspaces.slice"

const WorkspaceCreateDialog = () => {
  const { createWorkspace, createStatus } = useWorkspaces()
  const { user } = useAuth()
  const [workspaceInputTitle, setWorkspaceInputTitle] = useState('')
  const { isDialogOpen } = useAppSelector(state => state.workspaces)

  const dispatch = useAppDispatch()

  const create = async () => {
    if (!workspaceInputTitle.trim()) return
    const workspace = await createWorkspace({ title: workspaceInputTitle, user_id: (user as User).id }).unwrap()
    dispatch(closeDialog())
    dispatch(setSelectedWorkspace(workspace.id))
    setWorkspaceInputTitle('')
  }

  return (

    <Dialog open={isDialogOpen}>

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create Workspace</DialogTitle>
          <DialogDescription>
            Enter the title for your new workspace below.
          </DialogDescription>
        </DialogHeader>
        <div className="flex items-center gap-2">
          <div className="grid flex-1 gap-2">
            <Label htmlFor="title">
              Title
            </Label>
            <Input
              id="title"
              disabled={createStatus.isLoading}
              placeholder="My Workspace"
              onChange={(e) => setWorkspaceInputTitle(e.target.value)}
              value={workspaceInputTitle}
            />
          </div>
        </div>
        <DialogFooter className="sm:justify-start">
          <Button className="ml-auto" disabled={createStatus.isLoading} onClick={() => create()} type="button" variant="secondary">
            {createStatus.isLoading ? <Spinner /> : <Plus />}
            Create
          </Button>
          <DialogClose asChild>
            <Button onClick={() => dispatch(closeDialog())} type="button" variant="secondary">
              <X />
              Close
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default WorkspaceCreateDialog