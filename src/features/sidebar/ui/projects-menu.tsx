import PageSidebarMenu from '@/features/pages/pages/page-details/ui/sidebar-menu'
import { useProjects } from '@/features/projects/hooks/use-projects'
import CollapsibleLayout from '@/features/projects/ui/collapsible-layout'
import { SidebarMenuSkeleton } from '@/shared/ui/sidebar'

const ProjectsMenu = ({ workspaceId }: { workspaceId: number }) => {
  const { projects, isLoading } = useProjects(workspaceId)
  return (
    <>
      {isLoading && <div className="p-2"><SidebarMenuSkeleton /><SidebarMenuSkeleton /></div>}
      {projects && projects.map(project => (
        <CollapsibleLayout key={project.id} project={project}>
          <PageSidebarMenu workspaceId={workspaceId} projectId={project.id} />
        </CollapsibleLayout>
      ))}
    </>
  )
}

export default ProjectsMenu
