"use client";

import { useActionState } from "react";

import { CircleAlertIcon, KeyRoundIcon } from "lucide-react";

import {
  verifyLoginCodeAction,
  type VerifyState,
} from "@/app/(admin)/admin/actions/auth";
import { FormField } from "@/components/admin/FormBits";
import { Alert, AlertDescription } from "@/components/admin/ui/alert";
import { Button } from "@/components/admin/ui/button";
import { Input } from "@/components/admin/ui/input";

const initialState: VerifyState = {};

export default function VerifyForm() {
  const [state, formAction, isPending] = useActionState(
    verifyLoginCodeAction,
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

      <FormField label="Sign-in code" htmlFor="code">
        <Input
          id="code"
          name="code"
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern="[0-9]{6}"
          maxLength={6}
          placeholder="000000"
          className="text-center font-mono text-lg tracking-[0.4em]"
          required
          autoFocus
        />
      </FormField>

      <Button type="submit" className="mt-1 w-full" disabled={isPending}>
        <KeyRoundIcon />
        {isPending ? "Verifying..." : "Verify code"}
      </Button>
    </form>
  );
}
