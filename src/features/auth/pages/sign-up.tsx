import { useState } from "react";
import AuthLayout from "../components/auth-layout";
import { AuthForm } from "../components/auth-form";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { Navigate, useNavigate } from "react-router-dom";
import { errorMessage } from "@/app/base-query";
import { toast } from "sonner";

const SignUpPage = () => {
  const navigate = useNavigate();
  const { signUp, signUpStatus, token } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await signUp(name, email, password);
      navigate("/", { replace: true });
      toast.success('Account created')
    } catch {
      // the reason is shown in the form
    }
  };

  if (token) return <Navigate to="/" replace />;

  return (
    <AuthLayout>
      <AuthForm
        mode="signup"
        onSubmit={handleSignUp}
        isLoading={signUpStatus.isLoading}
        error={signUpStatus.isError ? errorMessage(signUpStatus.error, "Registration failed. Is the server running?") : undefined}
        name={name}
        email={email}
        password={password}
        setName={setName}
        setEmail={setEmail}
        setPassword={setPassword}
      />
    </AuthLayout>
  );
};

export default SignUpPage;
