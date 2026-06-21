"use client";

import { Suspense, useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Logo from "@/app/components/logo";
import { CheckCircle, AlertCircle, Loader2, ArrowLeft } from "lucide-react";
import Button from "@/app/components/button";
import { confirmEmail } from "@/app/utils/authAPI/auth";

type Step = "loading" | "success" | "error" | "form";

function ConfirmEmailContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tokenParam = searchParams.get("token") || "";

  const [token, setToken] = useState(tokenParam);
  const [step, setStep] = useState<Step>(tokenParam ? "loading" : "form");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (tokenParam) {
      handleConfirm(tokenParam);
    }
  }, [tokenParam]);

  const handleConfirm = async (t: string) => {
    setStep("loading");
    setErrorMessage("");

    try {
      await confirmEmail(t);
      setStep("success");
    } catch {
      setStep("error");
      setErrorMessage(
        "Email confirmation failed. The link may be invalid or expired."
      );
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (token.trim()) {
      handleConfirm(token.trim());
    }
  };

  return (
    <div className="bg-secondarybg backdrop-blur-sm rounded-2xl shadow-xl border border-white/10 dark:border-zinc-800 p-8 space-y-8">
      <div className="text-center space-y-3">
        <div className="flex justify-center">
          <Logo />
        </div>
        <h1 className="text-xl font-bold tracking-tight text-zinc-200 dark:text-zinc-50">
          Email confirmation
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          {step === "loading"
            ? "Verifying your email..."
            : step === "success"
              ? "Your email has been verified"
              : step === "error"
                ? "Confirmation failed"
                : "Enter your confirmation token"}
        </p>
      </div>

      {step === "loading" && (
        <div className="flex justify-center py-8">
          <Loader2 className="h-12 w-12 animate-spin text-blue-500" />
        </div>
      )}

      {step === "success" && (
        <div className="space-y-6 text-center">
          <div className="flex justify-center">
            <CheckCircle className="h-16 w-16 text-emerald-500" />
          </div>
          <p className="text-sm text-zinc-400">
            Your email has been confirmed successfully. You can now sign in.
          </p>
          <Link
            href="/login"
            className="inline-flex items-center justify-center w-full px-6 py-3 rounded-lg bg-emerald-600 text-white font-medium hover:bg-emerald-700 transition-colors"
          >
            Sign in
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
            Enter token manually
          </button>
        </div>
      )}

      {step === "form" && (
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-200">
              Confirmation token
            </label>
            <input
              type="text"
              placeholder="Paste your confirmation token"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              className="input w-full h-10 dark:bg-zinc-950/50 border-zinc-200 dark:border-zinc-800 px-3 rounded-lg text-sm"
              required
            />
          </div>
          <Button type="submit" variant="primary" fullWidth>
            Confirm email
          </Button>
        </form>
      )}
    </div>
  );
}

export default function ConfirmEmailPage() {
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
        <Suspense
          fallback={
            <div className="bg-secondarybg backdrop-blur-sm rounded-2xl shadow-xl border border-white/10 dark:border-zinc-800 p-8 flex justify-center py-8">
              <Loader2 className="h-12 w-12 animate-spin text-blue-500" />
            </div>
          }
        >
          <ConfirmEmailContent />
        </Suspense>
        <p className="text-center text-xs text-zinc-500 dark:text-zinc-400">
          &copy; {new Date().getFullYear()} Trainova Inc. All rights reserved.
        </p>
      </div>
    </div>
  );
}
