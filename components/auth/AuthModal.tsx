"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import LoginForm from "./LoginForm";
import SignupForm from "./SignupForm";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function AuthModal({ open, onClose }: Props) {
  const [mode, setMode] = useState<"login" | "signup">("login");

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-0 z-50 flex items-center justify-center px-4"
          >
            <div
              className="
                glass w-full max-w-md rounded-2xl p-8
                border border-black/10 dark:border-white/10
                bg-white/90 dark:bg-black/60
                shadow-xl
                "
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">
                  {mode === "login" ? "Welcome back" : "Create your account"}
                </h2>
                <button
                  onClick={onClose}
                  className="text-foreground/50 hover:text-foreground transition"
                >
                  ✕
                </button>
              </div>

              {/* Forms */}
              <div className="mt-6">
                {mode === "login" ? <LoginForm /> : <SignupForm />}
              </div>

              {/* Toggle */}
              <p className="mt-6 text-sm text-center text-foreground/60">
                {mode === "login" ? (
                  <>
                    Don’t have an account?{" "}
                    <button
                      onClick={() => setMode("signup")}
                      className="text-primary hover:underline"
                    >
                      Sign up
                    </button>
                  </>
                ) : (
                  <>
                    Already have an account?{" "}
                    <button
                      onClick={() => setMode("login")}
                      className="text-primary hover:underline"
                    >
                      Log in
                    </button>
                  </>
                )}
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
