import { logout } from '@/features/auth/slices/auth.slice'
import type { User } from '@/shared/types/user'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/shared/ui/dropdown-menu'
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/shared/ui/sidebar'
import { ChevronRight, LogOutIcon, User2 } from 'lucide-react'
import { useDispatch } from 'react-redux'

const UserMenuButton = ({ user }: { user: User }) => {
  const dispatch = useDispatch()
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton>
              <User2 /> {user.name}
              <ChevronRight className="ml-auto" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            side="right"
            className="w-[--radix-popper-anchor-width]"
          >
            <DropdownMenuItem onClick={() => dispatch(logout())}>
              <LogOutIcon /> Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>

  )
}

export default UserMenuButton