import { AuthGate } from "@/features/auth/components/auth-gate"
import { AppRoutes } from "@/routes/app-routes"
import { SidebarProvider } from "@/shared/ui/sidebar"
import { Toaster } from "@/shared/ui/sonner"

function App() {
  return (
    <>
      <Toaster theme="light" />
      <SidebarProvider>
        <AuthGate>
          <AppRoutes />
        </AuthGate>
      </SidebarProvider>
    </>
  )
}

export default App
