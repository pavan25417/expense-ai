"use client";

import { useState } from "react";
import OAuthButton from "./OAuthButton";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {},
  );

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const newErrors: typeof errors = {};

    if (!email.includes("@")) {
      newErrors.email = "Enter a valid email address";
    }

    if (password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);

    // Fake async (UX only)
    setTimeout(() => {
      setLoading(false);
      alert("Login successful (demo)");
    }, 1200);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* OAuth */}
      <OAuthButton
        label="Continue with Google"
        loading={loading}
        onClick={() => {
          setLoading(true);
          setTimeout(() => {
            setLoading(false);
            alert("Google login (demo)");
          }, 1200);
        }}
      />

      {/* Divider */}
      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-white/10" />
        <span className="text-xs text-foreground/50">or</span>
        <div className="h-px flex-1 bg-white/10" />
      </div>

      {/* Email */}
      <div>
        <label className="text-sm text-foreground/70">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setErrors((prev) => ({ ...prev, email: undefined }));
          }}
          className="
            mt-1 w-full rounded-xl
            bg-white dark:bg-transparent
            border border-black/15 dark:border-white/15
            px-4 py-3
            text-foreground
            focus:outline-none focus:ring-2 focus:ring-primary/40
            "
        />
        {errors.email && (
          <p className="mt-1 text-xs text-red-400">{errors.email}</p>
        )}
      </div>

      {/* Password */}
      <div>
        <label className="text-sm text-foreground/70">Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setErrors((prev) => ({ ...prev, password: undefined }));
          }}
          className="
            mt-1 w-full rounded-xl
            bg-white dark:bg-transparent
            border border-black/15 dark:border-white/15
            px-4 py-3
            text-foreground
            focus:outline-none focus:ring-2 focus:ring-primary/40
            "
        />
        {errors.password && (
          <p className="mt-1 text-xs text-red-400">{errors.password}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full mt-4 py-3 rounded-xl bg-primary text-white font-medium transition hover:opacity-90 disabled:opacity-60"
      >
        {loading ? "Logging in…" : "Log in"}
      </button>
    </form>
  );
}
