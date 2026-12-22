import { useProjects } from "@/features/projects/hooks/use-projects"
import { useWorkspaces } from "@/features/workspaces/hooks/use-workspaces.api"
import { paths } from "@/routes/paths"
import { useIds } from "@/routes/use-ids"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/shared/ui/breadcrumb"
import { SidebarTrigger } from "@/shared/ui/sidebar"
import * as React from "react"
import { Link } from "react-router-dom"

/** Top bar: sidebar button, where we are, and the main action of the screen. */
export function PageHeader({ current, action }: { current?: string; action?: React.ReactNode }) {
  const { workspaceId, projectId } = useIds()
  const { workspace } = useWorkspaces(undefined, workspaceId)
  const { project } = useProjects(undefined, projectId)

  const steps: { title: string; to?: string }[] = []
  if (workspace) steps.push({ title: workspace.title, to: paths.workspace(workspace.id) })
  if (workspace && project) steps.push({ title: project.title, to: paths.project(workspace.id, project.id) })
  if (current) steps.push({ title: current })

  return (
    <header className="bg-background sticky top-0 z-10 flex h-14 shrink-0 items-center gap-2 border-b px-2 md:px-4">
      <SidebarTrigger className="size-9 max-md:size-11" />
      <Breadcrumb className="min-w-0 flex-1">
        <BreadcrumbList className="flex-nowrap">
          {steps.map(({ title, to }, index) => {
            const last = index === steps.length - 1
            // Phones show only the place itself, the rest is in the sidebar.
            const visibility = last ? "min-w-0" : "max-md:hidden min-w-0"
            return (
              <React.Fragment key={`${index}-${title}`}>
                <BreadcrumbItem className={visibility}>
                  {last || !to
                    ? <BreadcrumbPage className="truncate">{title}</BreadcrumbPage>
                    : <BreadcrumbLink asChild className="truncate"><Link to={to}>{title}</Link></BreadcrumbLink>}
                </BreadcrumbItem>
                {!last && <BreadcrumbSeparator className="max-md:hidden" />}
              </React.Fragment>
            )
          })}
        </BreadcrumbList>
      </Breadcrumb>
      {action}
    </header>
  )
}
