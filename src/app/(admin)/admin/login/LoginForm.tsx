"use client";

import { useActionState } from "react";

import { loginAction, type LoginState } from "../actions/auth";

const initialState: LoginState = {};

export default function LoginForm({ next }: { next: string }) {
  const [state, formAction, isPending] = useActionState(
    loginAction,
    initialState,
  );

  return (
    <form action={formAction} className="admin-login-form">
      <input type="hidden" name="next" value={next} />
      {state.error && (
        <p className="admin-alert admin-alert-error" role="alert">
          {state.error}
        </p>
      )}
      <label className="admin-field">
        <span>Email</span>
        <input
          type="email"
          name="email"
          defaultValue={state.email}
          autoComplete="username"
          required
        />
      </label>
      <label className="admin-field">
        <span>Password</span>
        <input
          type="password"
          name="password"
          autoComplete="current-password"
          required
        />
      </label>
      <button type="submit" className="admin-btn" disabled={isPending}>
        {isPending ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}
