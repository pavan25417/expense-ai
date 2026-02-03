"use client";

import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";
import AuthModal from "@/components/auth/AuthModal";

export default function Navbar() {
  
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed top-6 left-1/2 -translate-x-1/2 z-40"
      >
        <div className="glass bg-card border border-white/10 px-6 py-3 rounded-2xl flex items-center gap-6 shadow-lg">
          {/* Logo */}
          <span className="font-semibold text-lg">
            Expense<span className="text-primary">AI</span>
          </span>

          <div className="w-px h-6 bg-foreground/10" />

          {/* Auth buttons */}
          <button onClick={() => setAuthOpen(true)}>Login</button>
          <button onClick={() => setAuthOpen(true)}>Sign up</button>

          <div className="w-px h-6 bg-foreground/10" />

          {/* Theme toggle */}
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-lg hover:bg-foreground/10 transition"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </motion.nav>

      {/* Modal */}
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </>
  );
}
