import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { useLoginMutation, useMeQuery, useSignUpMutation } from "../api/auth.api";
import { logout as logoutAction, setCredentials } from "../slices/auth.slice";
export const useAuth = () => {
  const dispatch = useAppDispatch();
  const { user, token, isLoggedIn } = useAppSelector(state => state.auth)


  const [loginMutation, loginStatus] = useLoginMutation()
  const [signUpMutation, signUpStatus] = useSignUpMutation()
  const {
    data: me,
    isFetching: isMeLoading,
    isError: isMeError,
  } = useMeQuery(undefined, {
    skip: !token, // <- не делаем запрос без токена
  });


  const login = async (email: string, password: string) => {
    const result = await loginMutation({ email, password }).unwrap();
    dispatch(setCredentials(result));
  }

  const signUp = async (name: string, email: string, password: string) => {
    const result = await signUpMutation({ name, email, password }).unwrap();
    dispatch(setCredentials(result));
  }


  const logout = () => dispatch(logoutAction())


  return {

    user,
    token,
    isLoggedIn,

    login,
    signUp,
    me,
    logout,

    loginStatus,
    signUpStatus,
    isMeLoading,

    isMeError
  }

}