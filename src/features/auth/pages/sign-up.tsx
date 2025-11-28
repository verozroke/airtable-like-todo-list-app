import { useState } from "react";
import AuthLayout from "../components/auth-layout";
import { AuthForm } from "../components/auth-form";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const SignUpPage = () => {
  const navigate = useNavigate();
  const { signUp, signUpStatus } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await signUp(name, email, password);
      navigate("/todos");
      toast.success('Signed Up successfully.')
    } catch {
      toast.error('Could not Sign Up successfully.')
    }
  };

  return (
    <AuthLayout>
      <AuthForm
        mode="signup"
        onSubmit={handleSignUp}
        isLoading={signUpStatus.isLoading}
        error={signUpStatus.isError ? "Registration failed" : undefined}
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
