
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
} from "@/shared/ui/sidebar"
import { useAuth } from "@/features/auth/hooks/use-auth"
import UserMenuButton from "./ui/user-menu-button"
import WorkspacesMenuButton from "./ui/workspaces-menu-button"
import type { User } from "@/shared/types/user"
import ProjectsMenu from "./ui/projects-menu"
import ProjectCreateButton from "../projects/ui/create-button"
import ProjectCreateDialog from "../projects/ui/create-dialog"
import { useParams } from "react-router-dom"
import WorkspaceCreateDialog from "../workspaces/ui/create-dialog"
import React from "react"
import { useAppDispatch } from "@/app/hooks"
import { setSelectedWorkspace } from "../workspaces/slices/workspaces.slice"

function UserSidebar() {
  const { user } = useAuth()
  const { workspaceId } = useParams()
  const dispatch = useAppDispatch()

  React.useEffect(() => {
    dispatch(setSelectedWorkspace(parseInt(workspaceId as string)))
  }, [dispatch, workspaceId])

  if (!workspaceId) {
    return
  }


  return (
    <>
      <WorkspaceCreateDialog />
      <Sidebar collapsible="offcanvas">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <WorkspacesMenuButton />
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <ProjectsMenu workspaceId={parseInt(workspaceId)} />
          <ProjectCreateDialog workspaceId={parseInt(workspaceId)} />
          <ProjectCreateButton />
        </SidebarContent>
        <SidebarFooter>
          <UserMenuButton user={user as User} />
        </SidebarFooter>
      </Sidebar>
    </>
  )
}

export default UserSidebar