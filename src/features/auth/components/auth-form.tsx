import { Button } from "@/shared/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/shared/ui/field";
import { Input } from "@/shared/ui/input";
import { Link } from "react-router-dom";

type AuthFormProps = {
  mode: "login" | "signup";
  onSubmit: (e: React.FormEvent) => void;
  isLoading?: boolean;
  error?: string;
  email: string;
  password: string;
  name?: string;
  setEmail: (v: string) => void;
  setPassword: (v: string) => void;
  setName?: (v: string) => void;
};

export function AuthForm({
  mode,
  onSubmit,
  isLoading,
  error,
  email,
  password,
  name,
  setEmail,
  setPassword,
  setName,
}: AuthFormProps) {
  const isLogin = mode === "login";

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">
            {isLogin ? "Welcome back" : "Create an account"}
          </CardTitle>

          <CardDescription>
            {isLogin
              ? "Login with your credentials"
              : "Register and start managing your todo list"}
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={onSubmit}>
            <FieldGroup>
              <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">
                {isLogin
                  ? "Login with email"
                  : "Enter your registration details"}
              </FieldSeparator>
              {/* NAME FIELD (ONLY SIGNUP) */}
              {!isLogin && (
                <Field>
                  <FieldLabel htmlFor="name">Name</FieldLabel>
                  <Input
                    id="name"
                    placeholder="Your name"
                    value={name}
                    required
                    onChange={(e) => setName?.(e.target.value)}
                  />
                </Field>
              )}

              {/* EMAIL */}
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  placeholder="m@example.com"
                  required
                  onChange={(e) => setEmail(e.target.value)}
                />
              </Field>

              {/* PASSWORD */}
              <Field>
                <FieldLabel htmlFor="password">Password</FieldLabel>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  required
                  onChange={(e) => setPassword(e.target.value)}
                />
              </Field>

              {/* SUBMIT */}
              <Field>
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading
                    ? "Loading..."
                    : isLogin
                      ? "Login"
                      : "Create account"}
                </Button>

                {error && (
                  <p className="text-red-500 text-sm mt-2 text-center">{error}</p>
                )}

                <FieldDescription className="text-center">
                  {isLogin ? (
                    <>
                      Don't have an account?{" "}
                      <Link to="/sign-up" className="underline">
                        Sign up
                      </Link>
                    </>
                  ) : (
                    <>
                      Already registered?{" "}
                      <Link to="/login" className="underline">
                        Login
                      </Link>
                    </>
                  )}
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>

      <FieldDescription className="px-6 text-center">
        By continuing, you agree to our{" "}
        <a href="#" className="underline">
          Terms of Service
        </a>{" "}
        and{" "}
        <a href="#" className="underline">
          Privacy Policy
        </a>
        .
      </FieldDescription>
    </div>
  );
}
