import { useAuth } from "@/features/auth/hooks/use-auth";
import { Button } from "@/shared/ui/button";
import { Field, FieldDescription } from "@/shared/ui/field";

/** Static demo only: opens the sample account in one press. */
export function DemoButton() {
  const { login, loginStatus } = useAuth();
  return (
    <Field>
      <Button
        type="button"
        size="lg"
        disabled={loginStatus.isLoading}
        onClick={async () => {
          const { DEMO_LOGIN } = await import("@/demo/seed");
          await login(DEMO_LOGIN.email, DEMO_LOGIN.password);
        }}
      >
        Open the demo account
      </Button>
      <FieldDescription className="text-center">Sample tasks of a small team, nothing to register.</FieldDescription>
    </Field>
  );
}
