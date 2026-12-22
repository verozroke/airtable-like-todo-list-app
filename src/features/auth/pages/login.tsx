import { useState } from "react";
import AuthLayout from "../components/auth-layout";
import { AuthForm } from "../components/auth-form";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { Navigate, useNavigate } from "react-router-dom";
import { errorMessage } from "@/app/base-query";
import { toast } from "sonner";

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, loginStatus, token } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await login(email, password);
      navigate("/", { replace: true });
      toast.success('Logged in')

    } catch {
      // the reason is shown in the form
    }
  };

  if (token) return <Navigate to="/" replace />;

  return (
    <AuthLayout>
      <AuthForm
        mode="login"
        onSubmit={handleLogin}
        isLoading={loginStatus.isLoading}
        error={loginStatus.isError ? errorMessage(loginStatus.error, "Could not login. Is the server running?") : undefined}
        email={email}
        password={password}
        setEmail={setEmail}
        setPassword={setPassword}
      />
    </AuthLayout>
  );
};

export default LoginPage;
