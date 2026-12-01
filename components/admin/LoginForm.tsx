"use client";

import { useActionState } from "react";
import { signIn, type FormState } from "@/app/admin/actions";

export function LoginForm({ from }: { from: string }) {
  const [state, formAction, pending] = useActionState<FormState, FormData>(
    signIn,
    {},
  );

  return (
    <div className="admin-login">
      <form action={formAction} className="admin-panel">
        <h1>Annabel&rsquo;s Admin</h1>
        <p className="admin-empty-note">Sign in to manage posts and Fun Run submissions.</p>

        <input type="hidden" name="from" value={from} />

        <label className="admin-field">
          <span>Email</span>
          <input name="email" type="email" autoComplete="username" required />
        </label>

        <label className="admin-field">
          <span>Password</span>
          <input
            name="password"
            type="password"
            autoComplete="current-password"
            required
          />
        </label>

        {state.error && <p className="admin-error">{state.error}</p>}

        <button className="admin-btn" type="submit" disabled={pending}>
          {pending ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}
