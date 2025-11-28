import { useAppSelector } from '@/app/hooks'
import PageCreateDialog from '@/features/pages/pages/page-details/ui/create-dialog'
import PageSidebarMenu from '@/features/pages/pages/page-details/ui/sidebar-menu'
import { useProjects } from '@/features/projects/hooks/use-projects'
import CollapsibleLayout from '@/features/projects/ui/collapsible-layout'
import { Spinner } from '@/shared/ui/spinner'

const ProjectsMenu = ({ workspaceId }: { workspaceId: number }) => {
  const { projects, isLoading } = useProjects(workspaceId)
  const { selectedProject } = useAppSelector(state => state.projects)
  return (
    <>
      {isLoading && <Spinner />}
      {projects && projects.map(project => (
        <CollapsibleLayout key={project.id} project={project}>
          <PageSidebarMenu projectId={project.id} />
        </CollapsibleLayout>
      ))}
      <PageCreateDialog projectId={selectedProject} />

    </>
  )
}

export default ProjectsMenu