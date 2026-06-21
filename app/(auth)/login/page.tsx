"use client";

import { useState } from "react";
import Logo from "@/app/components/logo";
import { ArrowLeft, Lock, Mail } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import Link from "next/link";
import Button from "@/app/components/button";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { login as loginApi } from "@/app/utils/authAPI/auth";
import { useAuth } from "@/app/contexts/AuthContext";
import { extractUserFromToken } from "@/app/contexts/AuthContext";
import { ROLE_REDIRECTS } from "@/app/types/authTypes";
import type { LoginRequest } from "@/app/types/authTypes";

export default function LoginPage() {
  const router = useRouter();
  const { login: authLogin } = useAuth();

  const [form, setForm] = useState<LoginRequest>({
    email: "",
    password: "",
  });

  const { mutate, isPending } = useMutation({
    mutationFn: (data: LoginRequest) => loginApi(data),
    onSuccess: (res) => {
      const token = res.token;
      const role = res.role;
      const session = extractUserFromToken(token);

      if (role) {
        session.role = role;
      }
      if (res.name) {
        session.fullName = res.name;
        session.showName = res.name.split(" ")[0] || res.name;
      }
      if (res.email) {
        session.email = res.email;
      }

      authLogin(token, session);
      toast.success(`Welcome back, ${session.showName}!`);

      setForm({ email: "", password: "" });

      const redirectPath = ROLE_REDIRECTS[session.role] || "/assistant-coach";
      router.push(redirectPath);
    },
    onError: () => {
      toast.error("Invalid email or password");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutate(form);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 text-zinc-100">
      <div className="w-full max-w-md space-y-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:transition-colors"
        >
          <ArrowLeft size={16} />
          <span>Back to Home</span>
        </Link>

        <div className="bg-secondarybg backdrop-blur-sm rounded-2xl shadow-xl border border-white/10 dark:border-zinc-800 p-8 space-y-8">
          <div className="text-center space-y-3">
            <div className="flex justify-center">
              <Logo />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-zinc-200 dark:text-zinc-50">
              Welcome back
            </h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Enter your credentials to access your analytics hub
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="text-sm font-medium leading-none text-zinc-900 dark:text-zinc-200"
                >
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3.5 h-4 w-4 text-zinc-500 dark:text-zinc-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="name@example.com"
                    className="pl-9 h-10 dark:bg-zinc-950/50 border-zinc-200 dark:border-zinc-800 focus-visible:ring-blue-500"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="password"
                  className="text-sm font-medium leading-none text-zinc-900 dark:text-zinc-200"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3.5 h-4 w-4 text-zinc-500 dark:text-zinc-400" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    className="pl-9 h-10 dark:bg-zinc-950/50 border-zinc-200 dark:border-zinc-800 focus-visible:ring-blue-500"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Checkbox
                  id="terms"
                  className="border-zinc-300 dark:border-zinc-700 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
                />
                <label
                  htmlFor="terms"
                  className="text-sm font-medium leading-none text-zinc-400 dark:text-zinc-300"
                >
                  Remember me
                </label>
              </div>
              <Link
                className="text-sm font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
                href="/forgot-password"
              >
                Forgot password?
              </Link>
            </div>

            <Button
              type="submit"
              variant="primary"
              fullWidth
              disabled={isPending}
            >
              {isPending ? "Signing in..." : "Sign in"}
            </Button>
          </form>
        </div>

        <p className="text-center text-xs text-zinc-500 dark:text-zinc-400">
          &copy; {new Date().getFullYear()} Trainova Inc. All rights reserved.
        </p>
      </div>
    </div>
  );
}
