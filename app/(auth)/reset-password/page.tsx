"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Logo from "@/app/components/logo";
import { ArrowLeft, Lock, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import Button from "@/app/components/button";
import { resetPassword } from "@/app/utils/authAPI/auth";
import toast from "react-hot-toast";

type Step = "form" | "success" | "error";

function ResetPasswordContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const emailParam = searchParams.get("email") || "";

  const [email, setEmail] = useState(emailParam);
  const [token, setToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [step, setStep] = useState<Step>("form");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (newPassword !== confirmPassword) {
      setErrorMessage("Passwords do not match");
      return;
    }

    if (newPassword.length < 6) {
      setErrorMessage("Password must be at least 6 characters");
      return;
    }

    if (!token.trim()) {
      setErrorMessage("Reset token is required");
      return;
    }

    setIsLoading(true);

    try {
      await resetPassword({ newPassword, token, email });
      setStep("success");
      toast.success("Password reset successful!");
    } catch {
      setStep("error");
      setErrorMessage("Failed to reset password. The token may be invalid or expired.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-secondarybg backdrop-blur-sm rounded-2xl shadow-xl border border-white/10 dark:border-zinc-800 p-8 space-y-8">
      <div className="text-center space-y-3">
        <div className="flex justify-center">
          <Logo />
        </div>
        <h1 className="text-xl font-bold tracking-tight text-zinc-200 dark:text-zinc-50">
          {step === "success" ? "Password reset" : "Enter new password"}
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          {step === "form"
            ? "Enter the reset token from your email and your new password"
            : step === "success"
              ? "Your password has been updated successfully"
              : "Unable to reset your password"}
        </p>
      </div>

      {step === "form" && (
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-200">Email</label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-10 dark:bg-zinc-950/50 border-zinc-200 dark:border-zinc-800"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-200">Reset token</label>
            <Input
              type="text"
              placeholder="Paste the token from your email"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              className="h-10 dark:bg-zinc-950/50 border-zinc-200 dark:border-zinc-800"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-200">New password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3.5 h-4 w-4 text-zinc-500 dark:text-zinc-400" />
              <Input
                type="password"
                placeholder="Min. 6 characters"
                className="pl-9 h-10 dark:bg-zinc-950/50 border-zinc-200 dark:border-zinc-800"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                minLength={6}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-200">Confirm password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3.5 h-4 w-4 text-zinc-500 dark:text-zinc-400" />
              <Input
                type="password"
                placeholder="Repeat your password"
                className="pl-9 h-10 dark:bg-zinc-950/50 border-zinc-200 dark:border-zinc-800"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
          </div>

          {errorMessage && (
            <p className="text-sm text-red-500 text-center">{errorMessage}</p>
          )}

          <Button type="submit" variant="primary" fullWidth disabled={isLoading}>
            {isLoading ? (
              <span className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                Resetting...
              </span>
            ) : (
              "Reset password"
            )}
          </Button>
        </form>
      )}

      {step === "success" && (
        <div className="space-y-6 text-center">
          <div className="flex justify-center">
            <CheckCircle className="h-16 w-16 text-emerald-500" />
          </div>
          <Link
            href="/login"
            className="inline-flex items-center justify-center w-full px-6 py-3 rounded-lg bg-emerald-600 text-white font-medium hover:bg-emerald-700 transition-colors"
          >
            Sign in with new password
          </Link>
        </div>
      )}

      {step === "error" && (
        <div className="space-y-6 text-center">
          <div className="flex justify-center">
            <AlertCircle className="h-16 w-16 text-red-500" />
          </div>
          <p className="text-sm text-red-400">{errorMessage}</p>
          <button
            onClick={() => setStep("form")}
            className="text-sm text-blue-500 hover:text-blue-400 transition-colors"
          >
            Try again
          </button>
          <Link
            href="/forgot-password"
            className="block text-sm text-zinc-400 hover:text-zinc-300 transition-colors"
          >
            Request a new reset token
          </Link>
        </div>
      )}
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 text-zinc-100">
      <div className="w-full max-w-md space-y-8">
        <Link
          href="/forgot-password"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:transition-colors"
        >
          <ArrowLeft size={16} />
          <span>Back</span>
        </Link>
        <Suspense
          fallback={
            <div className="bg-secondarybg backdrop-blur-sm rounded-2xl shadow-xl border border-white/10 dark:border-zinc-800 p-8 flex justify-center py-8">
              <Loader2 className="h-12 w-12 animate-spin text-blue-500" />
            </div>
          }
        >
          <ResetPasswordContent />
        </Suspense>
        <p className="text-center text-xs text-zinc-500 dark:text-zinc-400">
          &copy; {new Date().getFullYear()} Trainova Inc. All rights reserved.
        </p>
      </div>
    </div>
  );
}
