import { DEMO } from '@/app/base-query'
import { useAuth } from '@/features/auth/hooks/use-auth'
import { useDemoReset } from '@/demo/use-demo-reset'
import type { User } from '@/shared/types/user'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/shared/ui/dropdown-menu'
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/shared/ui/sidebar'
import { ChevronsUpDown, LogOutIcon, RotateCcw, User2 } from 'lucide-react'

const UserMenuButton = ({ user }: { user: User }) => {
  const { logout } = useAuth()
  const reset = useDemoReset()
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton>
              <User2 /> <span className="truncate">{user.name}</span>
              <ChevronsUpDown className="ml-auto" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent side="top" align="start" className="w-60">
            <DropdownMenuLabel className="text-muted-foreground truncate font-normal">{user.email}</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {DEMO && (
              <DropdownMenuItem onClick={() => void reset()}>
                <RotateCcw /> Reset sample data
              </DropdownMenuItem>
            )}
            <DropdownMenuItem onClick={logout}>
              <LogOutIcon /> Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>

  )
}

export default UserMenuButton
