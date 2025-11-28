import { Button } from "@/shared/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/shared/ui/dialog"
import { Input } from "@/shared/ui/input"
import { Label } from "@/shared/ui/label"
import { Plus, X } from "lucide-react"
import { Spinner } from "@/shared/ui/spinner"
import { useState } from "react"
import { usePages } from "@/features/pages/hooks/use-pages"
import { useAppDispatch, useAppSelector } from "@/app/hooks"
import { closeDialog, setSelectedPage } from "@/features/pages/slices/pages.slice"

const PageCreateDialog = ({ projectId }: { projectId: number }) => {
  const { createPage, createStatus } = usePages(projectId)
  const [pageInputTitle, setPageInputTitle] = useState('')
  const dispatch = useAppDispatch()
  const { isDialogOpen } = useAppSelector(state => state.pages)

  const create = async () => {
    if (!pageInputTitle.trim()) return
    const page = await createPage({ title: pageInputTitle, project_id: projectId }).unwrap()
    dispatch(closeDialog())
    dispatch(setSelectedPage(page.id))
    setPageInputTitle('')
  }

  return (

    <Dialog open={isDialogOpen}>

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create Page</DialogTitle>
          <DialogDescription>
            Enter the title for your new page below.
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
              placeholder="My Page"
              onChange={(e) => setPageInputTitle(e.target.value)}
              value={pageInputTitle}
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
export default PageCreateDialog