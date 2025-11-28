import { useState } from "react";
import AuthLayout from "../components/auth-layout";
import { AuthForm } from "../components/auth-form";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, loginStatus } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await login(email, password);
      navigate("/todos");
      toast.success('Logged In successfully.')

    } catch {
      toast.error('Could not login to your account')
    }
  };

  return (
    <AuthLayout>
      <AuthForm
        mode="login"
        onSubmit={handleLogin}
        isLoading={loginStatus.isLoading}
        error={loginStatus.isError ? "Invalid email or password" : undefined}
        email={email}
        password={password}
        setEmail={setEmail}
        setPassword={setPassword}
      />
    </AuthLayout>
  );
};

export default LoginPage;
