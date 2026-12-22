"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Mail, Lock, ArrowRight, Sparkles } from "lucide-react";
import { loginSchema } from "@/lib/validation";
import type { z } from "zod";
import { useApp } from "@/context/AppProvider";
import { AuthSplitLayout } from "@/components/auth/AuthSplitLayout";
import { SocialAuthButtons } from "@/components/auth/SocialAuthButtons";
import { Button, Input } from "@/components/ui";

type LoginValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const { login, loginDemo, showToast } = useApp();
  const [showPassword, setShowPassword] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      identifier: "",
      password: "",
      rememberMe: true,
    },
  });

  const onSubmit = async (values: LoginValues) => {
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 650));
    login(values.identifier);
    setSubmitting(false);
    router.push("/dashboard");
  };

  const handleSocial = async (provider: "Google" | "Apple") => {
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 500));
    showToast({
      title: `Signed in with ${provider}`,
      description: "Demo authentication connected successfully.",
      variant: "success",
    });
    loginDemo();
    setSubmitting(false);
    router.push("/dashboard");
  };

  const handleDemo = () => {
    loginDemo();
    router.push("/dashboard");
  };

  return (
    <AuthSplitLayout
      title="Welcome Back"
      subtitle="Sign in to view curated matches, respond to interests, and continue your private conversations."
      footerPrompt={
        <>
          New to Aurelia?{" "}
          <Link
            href="/register"
            className="font-semibold text-burgundy underline decoration-gold underline-offset-4 hover:text-burgundy-dark"
          >
            Create your free profile
          </Link>
        </>
      }
    >
      <div className="space-y-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <Input
            label="Email Address or Phone Number"
            type="text"
            autoComplete="username"
            placeholder="arjun.mehta@example.com"
            leftIcon={<Mail className="h-4 w-4" strokeWidth={1.6} />}
            error={errors.identifier?.message}
            {...register("identifier")}
          />

          <Input
            label="Password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Enter your password"
            leftIcon={<Lock className="h-4 w-4" strokeWidth={1.6} />}
            error={errors.password?.message}
            rightElement={
              <button
                type="button"
                onClick={() => setShowPassword((p) => !p)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="text-muted hover:text-charcoal p-1 transition-colors cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" strokeWidth={1.6} />
                ) : (
                  <Eye className="h-4 w-4" strokeWidth={1.6} />
                )}
              </button>
            }
            {...register("password")}
          />

          <div className="flex items-center justify-between gap-3 pt-1">
            <label className="inline-flex items-center gap-2 text-sm text-charcoal/85 cursor-pointer select-none">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-border-strong accent-burgundy cursor-pointer"
                {...register("rememberMe")}
              />
              <span>Remember me</span>
            </label>

            <Link
              href="/forgot-password"
              className="text-sm font-medium text-burgundy hover:text-burgundy-dark underline-offset-4 hover:underline transition-colors"
            >
              Forgot password?
            </Link>
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            isLoading={submitting}
            className="mt-2"
          >
            Sign In
            <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
          </Button>
        </form>

        <SocialAuthButtons
          onSelect={handleSocial}
          disabled={submitting}
          actionLabel="Sign in"
        />

        {/* Discreet Demo Member Access */}
        <div className="rounded-xl bg-beige/70 border border-gold/45 p-4 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-burgundy flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-gold-dark" strokeWidth={1.7} />
              Preview Member Experience
            </p>
            <p className="text-[11.5px] text-muted mt-0.5 leading-snug">
              Explore the dashboard with sample matches &amp; messages.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleDemo}
            className="shrink-0"
          >
            Demo Login
          </Button>
        </div>
      </div>
    </AuthSplitLayout>
  );
}
