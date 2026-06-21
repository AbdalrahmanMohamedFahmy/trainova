"use client";

import { useState } from "react";
import Link from "next/link";
import Logo from "@/app/components/logo";
import { ArrowLeft, Mail, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import Button from "@/app/components/button";
import { requestPasswordResetToken } from "@/app/utils/authAPI/auth";

type Step = "email" | "sent" | "error";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [step, setStep] = useState<Step>("email");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage("");

    try {
      await requestPasswordResetToken(email);
      setStep("sent");
    } catch {
      setStep("error");
      setErrorMessage("Failed to send reset request. Please check your email and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 text-zinc-100">
      <div className="w-full max-w-md space-y-8">
        <Link
          href="/login"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:transition-colors"
        >
          <ArrowLeft size={16} />
          <span>Back to login</span>
        </Link>

        <div className="bg-secondarybg backdrop-blur-sm rounded-2xl shadow-xl border border-white/10 dark:border-zinc-800 p-8 space-y-8">
          <div className="text-center space-y-3">
            <div className="flex justify-center">
              <Logo />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-zinc-200 dark:text-zinc-50">
              Reset your password
            </h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              {step === "email"
                ? "Enter your email and we'll send you a reset link"
                : step === "sent"
                  ? "Check your inbox for the reset token"
                  : "Something went wrong"}
            </p>
          </div>

          {/* STEP 1: Email entry */}
          {step === "email" && (
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="text-sm font-medium leading-none text-zinc-900 dark:text-zinc-200"
                >
                  Email address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3.5 h-4 w-4 text-zinc-500 dark:text-zinc-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="name@example.com"
                    className="pl-9 h-10 dark:bg-zinc-950/50 border-zinc-200 dark:border-zinc-800 focus-visible:ring-blue-500"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                variant="primary"
                fullWidth
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </span>
                ) : (
                  "Send reset link"
                )}
              </Button>
            </form>
          )}

          {/* STEP 2: Success — token sent */}
          {step === "sent" && (
            <div className="space-y-6 text-center">
              <div className="flex justify-center">
                <CheckCircle className="h-16 w-16 text-emerald-500" />
              </div>
              <p className="text-sm text-zinc-400">
                A password reset token has been sent to{" "}
                <span className="font-medium text-zinc-200">{email}</span>.
                Use it to reset your password.
              </p>
              <Link
                href={`/reset-password?email=${encodeURIComponent(email)}`}
                className="inline-flex items-center justify-center w-full px-6 py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors"
              >
                I have a reset token
              </Link>
              <button
                onClick={() => setStep("email")}
                className="text-sm text-blue-500 hover:text-blue-400 transition-colors"
              >
                Send again
              </button>
            </div>
          )}

          {/* ERROR state */}
          {step === "error" && (
            <div className="space-y-6 text-center">
              <div className="flex justify-center">
                <AlertCircle className="h-16 w-16 text-red-500" />
              </div>
              <p className="text-sm text-red-400">{errorMessage}</p>
              <button
                onClick={() => setStep("email")}
                className="text-sm text-blue-500 hover:text-blue-400 transition-colors"
              >
                Try again
              </button>
            </div>
          )}
        </div>

        <p className="text-center text-xs text-zinc-500 dark:text-zinc-400">
          &copy; {new Date().getFullYear()} Trainova Inc. All rights reserved.
        </p>
      </div>
    </div>
  );
}
