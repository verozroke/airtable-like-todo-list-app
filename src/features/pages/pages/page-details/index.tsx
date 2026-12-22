import { usePages } from "@/features/pages/hooks/use-pages"
import type { TodoDialogState } from "@/features/todos/components/todo-dialog"
import { TodoView } from "@/features/todos/pages/todo"
import { useIds } from "@/routes/use-ids"
import { EmptyState } from "@/shared/components/empty-state"
import { EntityMenu } from "@/shared/components/entity-menu"
import type { Page } from "@/shared/types/page"
import { Button } from "@/shared/ui/button"
import { FileQuestion, Plus } from "lucide-react"
import * as React from "react"
import { Link } from "react-router-dom"
import { PageLayout } from "./ui/page-layout"
import { usePageActions } from "./use-page-actions"

const PageDetails = () => {
  const { workspaceId, pageId } = useIds()
  const { page, isPageError } = usePages(undefined, pageId)

  if (isPageError || !pageId || !workspaceId) {
    return (
      <PageLayout>
        <EmptyState
          icon={FileQuestion}
          title="This page is not available"
          text="It was deleted or belongs to another account."
          action={<Button asChild><Link to="/">Go to my pages</Link></Button>}
        />
      </PageLayout>
    )
  }
  // The key starts filters, sorting and selection afresh on every page.
  return page ? <PageContent key={page.id} page={page} workspaceId={workspaceId} /> : <PageLayout />
}

function PageContent({ page, workspaceId }: { page: Page; workspaceId: number }) {
  const [dialog, setDialog] = React.useState<TodoDialogState>(null)
  const { updatePage } = usePages()
  const { deletePage } = usePageActions(workspaceId, page)

  return (
    <PageLayout
      current={page.title}
      action={
        <Button size="sm" onClick={() => setDialog({ status: "not started" })}>
          <Plus /> Add task
        </Button>
      }
    >
      <div className="flex items-start gap-1">
        <h1 className="min-w-0 text-2xl font-semibold tracking-tight break-words">{page.title}</h1>
        <EntityMenu
          kind="page"
          title={page.title}
          consequence="All its tasks go with it."
          onRename={(title) => updatePage({ id: page.id, title }).unwrap()}
          onDelete={deletePage}
        />
      </div>
      <TodoView pageId={page.id} dialog={dialog} setDialog={setDialog} />
    </PageLayout>
  )
}

export default PageDetails
