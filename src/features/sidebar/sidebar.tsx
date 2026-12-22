
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  useSidebar,
} from "@/shared/ui/sidebar"
import { DEMO } from "@/app/base-query"
import { useAppSelector } from "@/app/hooks"
import { useAuth } from "@/features/auth/hooks/use-auth"
import PageCreateDialog from "@/features/pages/pages/page-details/ui/create-dialog"
import { useIds } from "@/routes/use-ids"
import UserMenuButton from "./ui/user-menu-button"
import WorkspacesMenuButton from "./ui/workspaces-menu-button"
import type { User } from "@/shared/types/user"
import ProjectsMenu from "./ui/projects-menu"
import ProjectCreateButton from "../projects/ui/create-button"
import ProjectCreateDialog from "../projects/ui/create-dialog"
import { useLocation } from "react-router-dom"
import WorkspaceCreateDialog from "../workspaces/ui/create-dialog"
import React from "react"

function UserSidebar() {
  const { user } = useAuth()
  const { workspaceId } = useIds()
  const { selectedProject } = useAppSelector(state => state.projects)
  const { setOpenMobile } = useSidebar()
  const { pathname } = useLocation()

  // On phones the sidebar covers the page, so it closes once a page is chosen.
  React.useEffect(() => setOpenMobile(false), [pathname, setOpenMobile])

  return (
    <>
      <WorkspaceCreateDialog />
      {workspaceId && <ProjectCreateDialog workspaceId={workspaceId} />}
      {workspaceId && selectedProject && <PageCreateDialog workspaceId={workspaceId} projectId={selectedProject} />}
      <Sidebar collapsible="offcanvas">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <WorkspacesMenuButton />
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent className="gap-0">
          {workspaceId && (
            <>
              <ProjectsMenu workspaceId={workspaceId} />
              <ProjectCreateButton />
            </>
          )}
        </SidebarContent>
        <SidebarFooter>
          {DEMO && (
            <p className="text-muted-foreground px-2 text-xs">Demo with sample data. Changes stay in this browser.</p>
          )}
          <UserMenuButton user={user as User} />
        </SidebarFooter>
      </Sidebar>
    </>
  )
}

export default UserSidebar
