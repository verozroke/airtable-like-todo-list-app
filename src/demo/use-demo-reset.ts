import { DEMO } from "@/app/base-query"
import { useAuth } from "@/features/auth/hooks/use-auth"
import { useNavigate } from "react-router-dom"
import { toast } from "sonner"

/** Demo only: puts the sample data back and opens the sample account. */
export function useDemoReset() {
  const { login, resetCache } = useAuth()
  const navigate = useNavigate()
  return async () => {
    if (!DEMO) return
    const [{ resetDemo }, { DEMO_LOGIN }] = await Promise.all([import("./server"), import("./seed")])
    resetDemo()
    await login(DEMO_LOGIN.email, DEMO_LOGIN.password)
    resetCache()
    navigate("/", { replace: true })
    toast.success("Sample data is back")
  }
}
