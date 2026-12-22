import React from 'react'
import { authApi, useMeQuery } from '../api/auth.api';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { logout } from '../slices/auth.slice';
import { Spinner } from '@/shared/ui/spinner';

export const AuthGate = ({ children }: { children: React.ReactNode }) => {
  const dispatch = useAppDispatch();
  const token = useAppSelector((s) => s.auth.token);
  // если токена нет — даже не спрашиваем /auth/me
  const { isLoading, error } = useMeQuery(undefined, { skip: !token });

  // если токен плохой — выходим, редирект на вход сделает ProtectedRoute
  const rejected = !!token && !!error && 'status' in error && error.status === 401;
  React.useEffect(() => {
    if (!rejected) return;
    dispatch(logout());
    dispatch(authApi.util.resetApiState()); // forget the refusal, or the next login would hit it again
  }, [rejected, dispatch]);

  // если токен есть — проверяем валидность
  if (token && (isLoading || rejected)) {
    return (
      <p className="text-muted-foreground m-auto flex items-center gap-2 text-sm">
        <Spinner /> Checking your session
      </p>
    );
  }

  return <>{children}</>;
};
