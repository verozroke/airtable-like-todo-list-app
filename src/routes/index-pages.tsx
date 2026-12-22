import { useAppDispatch } from "@/app/hooks"
import { useAuth } from "@/features/auth/hooks/use-auth"
import { usePages } from "@/features/pages/hooks/use-pages"
import { PageLayout } from "@/features/pages/pages/page-details/ui/page-layout"
import { openDialog as openPageDialog } from "@/features/pages/slices/pages.slice"
import { useProjects } from "@/features/projects/hooks/use-projects"
import { openDialog as openProjectDialog, setSelectedProject } from "@/features/projects/slices/projects.slice"
import { useWorkspaces } from "@/features/workspaces/hooks/use-workspaces.api"
import { openDialog as openWorkspaceDialog } from "@/features/workspaces/slices/workspaces.slice"
import { EmptyState } from "@/shared/components/empty-state"
import { Button } from "@/shared/ui/button"
import { Briefcase, FileText, FolderOpen, Plus, TriangleAlert } from "lucide-react"
import { Link, Navigate } from "react-router-dom"
import { paths } from "./paths"
import { useIds } from "./use-ids"

// Addresses without a page lead to the first one there is, or offer to create it.

function Unavailable({ home }: { home?: boolean }) {
  return (
    <PageLayout>
      <EmptyState
        icon={TriangleAlert}
        title={home ? "Could not load your workspaces" : "Nothing at this address"}
        text={home ? "The server did not answer. Check that it is running." : "It was deleted or belongs to another account."}
        action={home
          ? <Button onClick={() => window.location.reload()}>Try again</Button>
          : <Button asChild><Link to="/">Go to my pages</Link></Button>}
      />
    </PageLayout>
  )
}

export function HomeIndex() {
  const { user } = useAuth()
  const { workspaces, isError } = useWorkspaces(user?.id)
  const dispatch = useAppDispatch()

  if (isError) return <Unavailable home />
  if (!workspaces) return <PageLayout />
  if (workspaces[0]) return <Navigate to={paths.workspace(workspaces[0].id)} replace />
  return (
    <PageLayout current="Home">
      <EmptyState
        icon={Briefcase}
        title="Create your first workspace"
        text="Projects live in workspaces, pages with tasks live in projects."
        action={<Button onClick={() => dispatch(openWorkspaceDialog())}><Plus /> Create workspace</Button>}
      />
    </PageLayout>
  )
}

export function WorkspaceIndex() {
  const { workspaceId } = useIds()
  const { projects, isError } = useProjects(workspaceId)
  const dispatch = useAppDispatch()

  if (isError || !workspaceId) return <Unavailable />
  if (!projects) return <PageLayout />
  if (projects[0]) return <Navigate to={paths.project(workspaceId, projects[0].id)} replace />
  return (
    <PageLayout>
      <EmptyState
        icon={FolderOpen}
        title="No projects here yet"
        text="A project groups pages about one job, for example an office move."
        action={<Button onClick={() => dispatch(openProjectDialog())}><Plus /> Create project</Button>}
      />
    </PageLayout>
  )
}

export function ProjectIndex() {
  const { workspaceId, projectId } = useIds()
  const { pages, isError } = usePages(projectId)
  const dispatch = useAppDispatch()

  if (isError || !workspaceId || !projectId) return <Unavailable />
  if (!pages) return <PageLayout />
  if (pages[0]) return <Navigate to={paths.page(workspaceId, projectId, pages[0].id)} replace />
  return (
    <PageLayout>
      <EmptyState
        icon={FileText}
        title="No pages in this project yet"
        text="Each page is a separate table of tasks."
        action={
          <Button onClick={() => {
            dispatch(setSelectedProject(projectId))
            dispatch(openPageDialog())
          }}>
            <Plus /> Create page
          </Button>
        }
      />
    </PageLayout>
  )
}
