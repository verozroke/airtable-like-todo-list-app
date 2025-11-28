import React from 'react'
import { useMeQuery } from '../api/auth.api';
import { useAppSelector } from '../../../app/hooks';

export const AuthGate = ({ children }: { children: React.ReactNode }) => {
  const token = useAppSelector((s) => s.auth.token);
  const { isLoading, isError } = useMeQuery();

  // если токена нет — даже не спрашиваем /auth/me
  if (!token) return <>{children}</>;


  // если токен есть — проверяем валидность
  if (isLoading) return <p>Проверка сессии...</p>;

  // если токен плохой — редирект сделает ProtectedRoute
  if (isError) return <>{children}</>;

  return <>{children}</>;
};
