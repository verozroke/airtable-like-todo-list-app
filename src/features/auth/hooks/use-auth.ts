import { pagesApi } from "@/features/pages/api/pages.api";
import { projectsApi } from "@/features/projects/api/projects.api";
import { todosApi } from "@/features/todos/api/todos.api";
import { workspacesApi } from "@/features/workspaces/api/workspaces.api";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { authApi, useLoginMutation, useSignUpMutation } from "../api/auth.api";
import { logout as logoutAction, setCredentials } from "../slices/auth.slice";

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const { user, token, isLoggedIn } = useAppSelector(state => state.auth)


  const [loginMutation, loginStatus] = useLoginMutation()
  const [signUpMutation, signUpStatus] = useSignUpMutation()

  // The next person at this browser must not see the lists of the previous one.
  const resetCache = () => {
    for (const api of [workspacesApi, projectsApi, pagesApi, todosApi]) dispatch(api.util.resetApiState())
  }

  const login = async (email: string, password: string) => {
    const result = await loginMutation({ email, password }).unwrap();
    dispatch(setCredentials(result));
  }

  const signUp = async (name: string, email: string, password: string) => {
    const result = await signUpMutation({ name, email, password }).unwrap();
    dispatch(setCredentials(result));
  }


  const logout = () => {
    dispatch(logoutAction())
    dispatch(authApi.util.resetApiState())
    resetCache()
  }


  return {

    user,
    token,
    isLoggedIn,

    login,
    signUp,
    logout,
    resetCache,

    loginStatus,
    signUpStatus,
  }

}
