"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { LogIn, LogOut, User, Shield } from "lucide-react";
import Logo from "../logo";
import ThemeToggle from "../ThemeToggle";
import { useAuth } from "@/app/contexts/AuthContext";

const sections = ["features", "impact", "compare", "contact"];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { user, isAuthenticated, isSystemAdmin, logout } = useAuth();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const linkClass = (id: string) =>
    `transition-colors ${
      activeSection === id
        ? "text-emerald-600 font-semibold"
        : "hover:text-emerald-600"
    }`;

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
  };

  return (
    <motion.nav
      className="flex justify-center sticky top-4 mb-8 z-50"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="flex items-center justify-between w-[90%] px-4 py-4 bg-primarytx/20 backdrop-blur-md border border-border/20 rounded-full shadow-lg shadow-black/5">
        {/* Logo */}
        <Logo />

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
          {sections.map((id) => (
            <li key={id}>
              <Link href={`#${id}`} className={linkClass(id)}>
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </Link>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <ThemeToggle />

          {isAuthenticated && user ? (
            /* User Menu (authenticated) */
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 bg-emerald-600/10 text-emerald-600 px-4 py-2 rounded-full text-sm font-medium hover:bg-emerald-600/20 transition-colors"
              >
                <User className="w-4 h-4" />
                <span className="hidden sm:inline truncate max-w-[100px]">{user.fullName}</span>
              </button>

              {userMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute right-0 top-full mt-2 w-56 bg-background border border-border rounded-xl shadow-xl p-2 space-y-1"
                >
                  <div className="px-3 py-2 border-b border-border">
                    <p className="text-sm font-medium truncate">{user.fullName}</p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      {isSystemAdmin && <Shield className="w-3 h-3 text-emerald-500" />}
                      {user.role}
                    </p>
                  </div>

                  <Link
                    href={
                      isSystemAdmin
                        ? "/medical"
                        : user.role === "HeadCoach"
                          ? "/head-coach"
                          : user.role === "AssistantCoach"
                            ? "/assistant-coach"
                            : user.role === "FitnessCoach"
                              ? "/fitness"
                              : "/medical"
                    }
                    onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg hover:bg-muted/50 transition-colors w-full"
                  >
                    Dashboard
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg hover:bg-muted/50 transition-colors w-full text-red-500"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </motion.div>
              )}
            </div>
          ) : (
            /* Login Button (unauthenticated) */
            <Link
              href="/login"
              className="flex items-center gap-2 bg-emerald-600 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-emerald-700 transition-colors"
            >
              <LogIn className="w-4 h-4" />
              <span className="hidden sm:inline">Login</span>
            </Link>
          )}

          {/* Mobile Button */}
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <motion.ul
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full mt-2 w-[90%] bg-primarybg/95 backdrop-blur-md border border-border/20 rounded-xl flex flex-col gap-3 p-6 shadow-xl"
        >
          {sections.map((id) => (
            <Link
              key={id}
              href={`#${id}`}
              onClick={() => setMenuOpen(false)}
              className={linkClass(id) + " block p-2 text-center text-lg"}
            >
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </Link>
          ))}
          <hr className="border-border" />
          {isAuthenticated ? (
            <button
              onClick={() => {
                setMenuOpen(false);
                handleLogout();
              }}
              className="block p-2 text-center text-lg text-red-500"
            >
              Logout ({user?.fullName})
            </button>
          ) : (
            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="block p-2 text-center text-lg text-emerald-600 font-semibold"
            >
              Login
            </Link>
          )}
        </motion.ul>
      )}
    </motion.nav>
  );
}
