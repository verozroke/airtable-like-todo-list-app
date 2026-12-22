import { usePages } from '@/features/pages/hooks/use-pages'
import { paths } from '@/routes/paths'
import { useIds } from '@/routes/use-ids'
import { EntityMenu } from '@/shared/components/entity-menu'
import type { Page } from '@/shared/types/page'
import { SidebarMenuButton, SidebarMenuItem } from '@/shared/ui/sidebar'
import { Link } from 'react-router-dom'
import { usePageActions } from '../use-page-actions'

const PageSidebarMenuItem = ({ page, workspaceId }: { page: Page, workspaceId: number }) => {
  const { pageId } = useIds()
  const { updatePage } = usePages()
  const { deletePage } = usePageActions(workspaceId, page)
  return (
    <SidebarMenuItem>
      <SidebarMenuButton asChild isActive={page.id === pageId} className="pr-9 max-md:pr-12">
        <Link to={paths.page(workspaceId, page.project_id, page.id)}>
          <span>{page.title}</span>
        </Link>
      </SidebarMenuButton>
      <EntityMenu
        className="absolute top-0 right-0 pointer-fine:opacity-0 pointer-fine:group-hover/menu-item:opacity-100 focus-visible:opacity-100 data-[state=open]:opacity-100"
        kind="page"
        title={page.title}
        consequence="All its tasks go with it."
        onRename={(title) => updatePage({ id: page.id, title }).unwrap()}
        onDelete={deletePage}
      />
    </SidebarMenuItem>
  )
}

export default PageSidebarMenuItem
