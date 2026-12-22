import { usePages } from '@/features/pages/hooks/use-pages'
import { SidebarMenu } from '@/shared/ui/sidebar'
import PageSidebarMenuItem from './sidebar-menu-item'
import PageCreateButton from './create-button'

const PageSidebarMenu = ({ workspaceId, projectId }: { workspaceId: number, projectId: number }) => {
  const { pages } = usePages(projectId)
  return (
    <SidebarMenu>
      {pages && pages.map((page) => (
        <PageSidebarMenuItem key={page.id} page={page} workspaceId={workspaceId} />
      ))}

      <PageCreateButton projectId={projectId} />

    </SidebarMenu>
  )
}

export default PageSidebarMenu
