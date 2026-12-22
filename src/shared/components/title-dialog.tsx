import { errorMessage } from "@/app/base-query"
import { Button } from "@/shared/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/shared/ui/dialog"
import { Input } from "@/shared/ui/input"
import { Label } from "@/shared/ui/label"
import { Spinner } from "@/shared/ui/spinner"
import * as React from "react"
import { toast } from "sonner"

type Props = {
  open: boolean
  onClose: () => void
  heading: string
  description: string
  placeholder?: string
  initial?: string
  submitLabel: string
  onSubmit: (title: string) => Promise<unknown>
}

/** Asks for one title: used to create and rename workspaces, projects and pages. */
export function TitleDialog({ open, onClose, heading, description, ...form }: Props) {
  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{heading}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <TitleForm onClose={onClose} {...form} />
      </DialogContent>
    </Dialog>
  )
}

function TitleForm({ onClose, placeholder, initial = "", submitLabel, onSubmit }: Omit<Props, "open" | "heading" | "description">) {
  const [title, setTitle] = React.useState(initial)
  const [saving, setSaving] = React.useState(false)
  const id = React.useId()

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || saving) return
    setSaving(true)
    try {
      await onSubmit(title.trim())
      onClose()
    } catch (error) {
      toast.error(errorMessage(error, "Could not save"))
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      <div className="grid gap-2">
        <Label htmlFor={id}>Title</Label>
        <Input
          id={id}
          value={title}
          placeholder={placeholder}
          autoComplete="off"
          disabled={saving}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      <DialogFooter>
        <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
        <Button type="submit" disabled={!title.trim() || saving}>
          {saving && <Spinner />}
          {submitLabel}
        </Button>
      </DialogFooter>
    </form>
  )
}
