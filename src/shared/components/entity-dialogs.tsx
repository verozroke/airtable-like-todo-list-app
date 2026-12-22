import { errorMessage } from "@/app/base-query"
import { Button } from "@/shared/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/shared/ui/dialog"
import * as React from "react"
import { toast } from "sonner"
import { TitleDialog } from "./title-dialog"

export type EntityAction = "rename" | "delete" | null

type Props = {
  action: EntityAction
  onClose: () => void
  /** "workspace", "project" or "page" */
  kind: string
  title: string
  /** What disappears together with it. */
  consequence: string
  onRename: (title: string) => Promise<unknown>
  onDelete: () => Promise<unknown>
}

/** Rename and delete dialogs shared by workspaces, projects and pages. */
export function EntityDialogs({ action, onClose, kind, title, consequence, onRename, onDelete }: Props) {
  const [deleting, setDeleting] = React.useState(false)

  const confirm = async () => {
    setDeleting(true)
    try {
      await onDelete()
      onClose()
      toast.success(`"${title}" deleted`)
    } catch (error) {
      toast.error(errorMessage(error, `Could not delete the ${kind}`))
    } finally {
      setDeleting(false)
    }
  }

  return (
    <>
      <TitleDialog
        open={action === "rename"}
        onClose={onClose}
        heading={`Rename ${kind}`}
        description={`The new title appears everywhere the ${kind} is shown.`}
        initial={title}
        submitLabel="Save"
        onSubmit={onRename}
      />
      <Dialog open={action === "delete"} onOpenChange={(next) => !next && onClose()}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="leading-snug break-words">Delete "{title}"?</DialogTitle>
            <DialogDescription>{consequence} This cannot be undone.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={onClose}>Cancel</Button>
            <Button variant="destructive" disabled={deleting} onClick={() => void confirm()}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
