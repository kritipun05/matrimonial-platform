"use client";

import * as React from "react";
import Link from "next/link";
import { Mail, ArrowLeft, ArrowRight, CheckCircle2, Lock } from "lucide-react";
import { AuthSplitLayout } from "@/components/auth/AuthSplitLayout";
import { PasswordStrength } from "@/components/auth/PasswordStrength";
import { Button, Input } from "@/components/ui";
import { useApp } from "@/context/AppProvider";

export default function ForgotPasswordPage() {
  const { showToast } = useApp();
  const [step, setStep] = React.useState<"request" | "sent" | "reset">("request");
  const [email, setEmail] = React.useState("");
  const [error, setError] = React.useState("");
  const [newPassword, setNewPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const handleRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    setLoading(false);
    setStep("sent");
    showToast({
      title: "Reset link sent",
      description: `Check ${email} for recovery instructions.`,
      variant: "info",
    });
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    setError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    setLoading(false);
    showToast({
      title: "Password updated",
      description: "You can now sign in with your new password.",
      variant: "success",
    });
    setStep("request");
    setEmail("");
    setNewPassword("");
  };

  return (
    <AuthSplitLayout
      title={
        step === "request"
          ? "Reset Your Password"
          : step === "sent"
          ? "Check Your Inbox"
          : "Create a New Password"
      }
      subtitle={
        step === "request"
          ? "Enter the email linked to your Aurelia profile and we will send secure recovery instructions."
          : step === "sent"
          ? `We sent a discreet password recovery link to ${email}.`
          : "Choose a strong, memorable password to keep your account private."
      }
      footerPrompt={
        <Link
          href="/login"
          className="inline-flex items-center gap-1.5 font-medium text-burgundy hover:text-burgundy-dark"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
          Back to Sign In
        </Link>
      }
    >
      {step === "request" && (
        <form onSubmit={handleRequest} className="space-y-4" noValidate>
          <Input
            label="Email Address"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError("");
            }}
            leftIcon={<Mail className="h-4 w-4" strokeWidth={1.6} />}
            error={error}
          />
          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            isLoading={loading}
          >
            Send Recovery Link
            <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
          </Button>
        </form>
      )}

      {step === "sent" && (
        <div className="rounded-2xl border border-gold/45 bg-surface p-7 text-center space-y-4 shadow-[var(--shadow-soft)]">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold-soft border border-gold/50 text-burgundy">
            <CheckCircle2 className="h-7 w-7" strokeWidth={1.6} />
          </div>
          <p className="text-sm text-muted leading-relaxed">
            For security, the link expires in 30 minutes. Didn&apos;t see it? Check
            your spam folder or try again below.
          </p>
          <div className="flex flex-col sm:flex-row gap-2.5 justify-center pt-2">
            <Button variant="primary" onClick={() => setStep("reset")}>
              Preview Reset Form
            </Button>
            <Button variant="outline" onClick={() => setStep("request")}>
              Use Different Email
            </Button>
          </div>
        </div>
      )}

      {step === "reset" && (
        <form onSubmit={handleReset} className="space-y-4" noValidate>
          <div className="space-y-2">
            <Input
              label="New Password"
              type="password"
              placeholder="Minimum 8 characters"
              value={newPassword}
              onChange={(e) => {
                setNewPassword(e.target.value);
                if (error) setError("");
              }}
              leftIcon={<Lock className="h-4 w-4" strokeWidth={1.6} />}
              error={error}
            />
            <PasswordStrength password={newPassword} />
          </div>
          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            isLoading={loading}
          >
            Update Password
          </Button>
        </form>
      )}
    </AuthSplitLayout>
  );
}
