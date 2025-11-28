import { Button } from "@/shared/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/shared/ui/dialog"
import { Input } from "@/shared/ui/input"
import { Label } from "@/shared/ui/label"
import { Plus, X } from "lucide-react"
import { Spinner } from "@/shared/ui/spinner"
import { useState } from "react"
import { useProjects } from "../hooks/use-projects"
import { useAppDispatch, useAppSelector } from "@/app/hooks"
import { closeDialog, setSelectedProject } from "../slices/projects.slice"
import { useNavigate } from "react-router-dom"

const ProjectCreateDialog = ({ workspaceId }: { workspaceId: number }) => {
  const { createProject, createStatus } = useProjects()
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const { isDialogOpen } = useAppSelector(state => state.projects)
  const [projectInputTitle, setProjectInputTitle] = useState('')

  const create = async () => {
    if (!projectInputTitle.trim()) return
    const project = await createProject({ title: projectInputTitle, workspace_id: workspaceId }).unwrap()
    dispatch(closeDialog())
    dispatch(setSelectedProject(project.id))
    setProjectInputTitle('')
    navigate(`/workspace/${workspaceId}/group/${project.id}`)
  }

  return (

    <Dialog open={isDialogOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create Project</DialogTitle>
          <DialogDescription>
            Enter the title for your new project below.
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
              placeholder="My Project"
              onChange={(e) => setProjectInputTitle(e.target.value)}
              value={projectInputTitle}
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
export default ProjectCreateDialog