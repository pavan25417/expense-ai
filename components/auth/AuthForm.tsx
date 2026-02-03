"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function AuthForm() {
  const [mode, setMode] = useState<"login" | "signup">("login");

  return (
    <div className="glass bg-card border border-white/10 rounded-3xl p-8 shadow-xl w-full max-w-md">
      {/* Toggle */}
      <div className="flex mb-8 bg-foreground/5 rounded-xl p-1">
        <button
          onClick={() => setMode("login")}
          className={`flex-1 py-2 rounded-lg text-sm font-medium transition ${
            mode === "login"
              ? "bg-background text-foreground"
              : "text-foreground/60"
          }`}
        >
          Login
        </button>
        <button
          onClick={() => setMode("signup")}
          className={`flex-1 py-2 rounded-lg text-sm font-medium transition ${
            mode === "signup"
              ? "bg-background text-foreground"
              : "text-foreground/60"
          }`}
        >
          Sign Up
        </button>
      </div>

      <AnimatePresence mode="wait">
        {mode === "login" ? (
          <motion.form
            key="login"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="space-y-4"
          >
            <h3 className="text-xl font-semibold">Welcome back</h3>
            <p className="text-sm text-foreground/60">
              Log in to view your expense insights.
            </p>

            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-3 rounded-xl bg-background border border-foreground/10 focus:outline-none focus:ring-2 focus:ring-primary/40"
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-3 rounded-xl bg-background border border-foreground/10 focus:outline-none focus:ring-2 focus:ring-primary/40"
            />

            <button className="w-full py-3 rounded-xl bg-primary text-white font-medium hover:scale-[1.02] transition">
              Login
            </button>
          </motion.form>
        ) : (
          <motion.form
            key="signup"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="space-y-4"
          >
            <h3 className="text-xl font-semibold">Create account</h3>
            <p className="text-sm text-foreground/60">
              Start understanding your spending.
            </p>

            <input
              type="text"
              placeholder="Full Name"
              className="w-full px-4 py-3 rounded-xl bg-background border border-foreground/10 focus:outline-none focus:ring-2 focus:ring-primary/40"
            />

            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-3 rounded-xl bg-background border border-foreground/10 focus:outline-none focus:ring-2 focus:ring-primary/40"
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-3 rounded-xl bg-background border border-foreground/10 focus:outline-none focus:ring-2 focus:ring-primary/40"
            />

            <button className="w-full py-3 rounded-xl bg-primary text-white font-medium hover:scale-[1.02] transition">
              Sign Up
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
