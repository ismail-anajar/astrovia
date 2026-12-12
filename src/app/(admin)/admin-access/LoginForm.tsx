"use client";

import { useActionState } from "react";

import { CircleAlertIcon, LogInIcon } from "lucide-react";

import {
  loginAction,
  type LoginState,
} from "@/app/(admin)/admin/actions/auth";
import { FormField } from "@/components/admin/FormBits";
import { Alert, AlertDescription } from "@/components/admin/ui/alert";
import { Button } from "@/components/admin/ui/button";
import { Input } from "@/components/admin/ui/input";

const initialState: LoginState = {};

export default function LoginForm() {
  const [state, formAction, isPending] = useActionState(
    loginAction,
    initialState,
  );

  return (
    <form action={formAction} className="grid gap-5">
      {state.error ? (
        <Alert variant="destructive">
          <CircleAlertIcon />
          <AlertDescription>{state.error}</AlertDescription>
        </Alert>
      ) : null}

      <FormField label="Email" htmlFor="email">
        <Input
          id="email"
          type="email"
          name="email"
          defaultValue={state.email}
          autoComplete="username"
          required
        />
      </FormField>

      <FormField label="Password" htmlFor="password">
        <Input
          id="password"
          type="password"
          name="password"
          autoComplete="current-password"
          required
        />
      </FormField>

      <p className="text-xs text-muted-foreground">
        After your password is verified, we will email you a one-time code.
      </p>

      <Button type="submit" className="mt-1 w-full" disabled={isPending}>
        <LogInIcon />
        {isPending ? "Sending code..." : "Continue"}
      </Button>
    </form>
  );
}
