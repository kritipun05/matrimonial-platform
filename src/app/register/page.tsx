"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import type { z } from "zod";
import {
  User,
  Mail,
  Phone,
  Calendar,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
  RotateCcw,
} from "lucide-react";
import { registerSchema } from "@/lib/validation";
import { useApp } from "@/context/AppProvider";
import { AuthSplitLayout } from "@/components/auth/AuthSplitLayout";
import { RoleSelector } from "@/components/auth/RoleSelector";
import { PasswordStrength } from "@/components/auth/PasswordStrength";
import { OtpInput } from "@/components/auth/OtpInput";
import { SocialAuthButtons } from "@/components/auth/SocialAuthButtons";
import { Button, Input, Select } from "@/components/ui";

type RegisterValues = z.infer<typeof registerSchema>;

const COUNTRY_CODES = [
  { label: "+1 (US/CA)", value: "+1" },
  { label: "+44 (UK)", value: "+44" },
  { label: "+91 (IN)", value: "+91" },
  { label: "+971 (UAE)", value: "+971" },
  { label: "+65 (SG)", value: "+65" },
  { label: "+61 (AU)", value: "+61" },
];

export default function RegisterPage() {
  const router = useRouter();
  const { registerUser, loginDemo, showToast } = useApp();

  const [step, setStep] = React.useState<"details" | "otp" | "verified">("details");
  const [countryCode, setCountryCode] = React.useState("+1");
  const [showPassword, setShowPassword] = React.useState(false);
  const [pendingValues, setPendingValues] = React.useState<RegisterValues | null>(null);
  const [otp, setOtp] = React.useState("");
  const [otpError, setOtpError] = React.useState("");
  const [verifying, setVerifying] = React.useState(false);
  const [resendSeconds, setResendSeconds] = React.useState(45);

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      role: "bride",
      gender: "bride",
      fullName: "",
      email: "",
      phone: "",
      dateOfBirth: "",
      password: "",
      acceptTerms: false,
    },
  });

  const watchedPassword = watch("password");

  // Countdown timer for OTP resend
  React.useEffect(() => {
    if (step !== "otp" || resendSeconds <= 0) return;
    const timer = window.setInterval(() => {
      setResendSeconds((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [step, resendSeconds]);

  const onSubmitDetails = async (values: RegisterValues) => {
    setVerifying(true);
    await new Promise((r) => setTimeout(r, 600));
    setPendingValues(values);
    setOtp("");
    setOtpError("");
    setResendSeconds(45);
    setVerifying(false);
    setStep("otp");
    showToast({
      title: "Verification code sent",
      description: `Enter any 6 digits (demo code: 123456) sent to ${countryCode} ${values.phone}.`,
      variant: "info",
    });
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(otp)) {
      setOtpError("Please enter all 6 digits of your verification code.");
      return;
    }
    setOtpError("");
    setVerifying(true);
    await new Promise((r) => setTimeout(r, 700));

    if (pendingValues) {
      registerUser({
        role: pendingValues.role,
        fullName: pendingValues.fullName,
        email: pendingValues.email,
        phone: `${countryCode} ${pendingValues.phone}`,
        dateOfBirth: pendingValues.dateOfBirth,
        gender: pendingValues.gender,
      });
    }

    setVerifying(false);
    setStep("verified");
    window.setTimeout(() => {
      router.push("/dashboard");
    }, 1300);
  };

  const handleResend = () => {
    setResendSeconds(45);
    setOtp("");
    setOtpError("");
    showToast({
      title: "New code delivered",
      description: "A fresh 6-digit verification code has been sent.",
      variant: "info",
    });
  };

  const handleSocial = async (provider: "Google" | "Apple") => {
    setVerifying(true);
    await new Promise((r) => setTimeout(r, 500));
    showToast({
      title: `Connected via ${provider}`,
      description: "Signed into your demo member profile.",
      variant: "success",
    });
    loginDemo();
    setVerifying(false);
    router.push("/dashboard");
  };

  const titles = {
    details: {
      title: "Begin Your Forever Story",
      subtitle:
        "Create a dignified, private profile designed for sincere individuals and families.",
    },
    otp: {
      title: "Verify Your Number",
      subtitle: pendingValues
        ? `We sent a 6-digit security code to ${countryCode} ${pendingValues.phone} and ${pendingValues.email}.`
        : "Enter the 6-digit security code sent to your phone.",
    },
    verified: {
      title: "Profile Verified",
      subtitle: "Welcome to Aurelia Matrimony. Preparing your private dashboard.",
    },
  };

  return (
    <AuthSplitLayout
      title={titles[step].title}
      subtitle={titles[step].subtitle}
      imageSrc="/images/hero/couple-hero.jpg"
      footerPrompt={
        step === "details" ? (
          <>
            Already a member?{" "}
            <Link
              href="/login"
              className="font-semibold text-burgundy underline decoration-gold underline-offset-4 hover:text-burgundy-dark"
            >
              Sign in here
            </Link>
          </>
        ) : undefined
      }
    >
      {/* Subtle 2-Step Indicator */}
      <div className="mb-6 flex items-center gap-3">
        <div className="flex items-center gap-2">
          <span
            className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-semibold tabular-nums ${
              step === "details"
                ? "bg-burgundy text-ivory"
                : "bg-success text-ivory"
            }`}
          >
            {step === "details" ? "1" : <CheckCircle2 className="h-3.5 w-3.5" />}
          </span>
          <span className="text-xs font-medium text-charcoal">
            Account Details
          </span>
        </div>
        <span className="h-px flex-1 bg-border" aria-hidden="true" />
        <div className="flex items-center gap-2">
          <span
            className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-semibold tabular-nums ${
              step === "otp"
                ? "bg-burgundy text-ivory"
                : step === "verified"
                ? "bg-success text-ivory"
                : "bg-beige text-muted border border-border"
            }`}
          >
            {step === "verified" ? <CheckCircle2 className="h-3.5 w-3.5" /> : "2"}
          </span>
          <span
            className={`text-xs font-medium ${
              step === "details" ? "text-muted" : "text-charcoal"
            }`}
          >
            OTP Verification
          </span>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === "details" && (
          <motion.div
            key="details"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5"
          >
            <form
              onSubmit={handleSubmit(onSubmitDetails)}
              className="space-y-4"
              noValidate
            >
              <Controller
                name="role"
                control={control}
                render={({ field }) => (
                  <RoleSelector
                    value={field.value}
                    onChange={(nextRole) => {
                      field.onChange(nextRole);
                      setValue("gender", nextRole, { shouldValidate: true });
                    }}
                  />
                )}
              />

              <Input
                label="Full Name"
                placeholder="e.g. Ananya Kapoor"
                autoComplete="name"
                leftIcon={<User className="h-4 w-4" strokeWidth={1.6} />}
                error={errors.fullName?.message}
                {...register("fullName")}
              />

              <Input
                label="Email Address"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                leftIcon={<Mail className="h-4 w-4" strokeWidth={1.6} />}
                error={errors.email?.message}
                {...register("email")}
              />

              <div className="space-y-1.5">
                <span className="block text-[13px] font-medium text-charcoal">
                  Phone Number
                </span>
                <div className="grid grid-cols-[126px_1fr] gap-2.5">
                  <Select
                    aria-label="Country code"
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    options={COUNTRY_CODES}
                  />
                  <Input
                    type="tel"
                    placeholder="212 555 0148"
                    autoComplete="tel-national"
                    leftIcon={<Phone className="h-4 w-4" strokeWidth={1.6} />}
                    error={errors.phone?.message}
                    {...register("phone")}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <Input
                  label="Date of Birth"
                  type="date"
                  leftIcon={<Calendar className="h-4 w-4" strokeWidth={1.6} />}
                  error={errors.dateOfBirth?.message}
                  {...register("dateOfBirth")}
                />

                <Select
                  label="Gender"
                  options={[
                    { label: "Female (Bride)", value: "bride" },
                    { label: "Male (Groom)", value: "groom" },
                  ]}
                  error={errors.gender?.message}
                  {...register("gender")}
                />
              </div>

              <div className="space-y-2">
                <Input
                  label="Create Password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Min. 8 characters, 1 uppercase & 1 number"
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
                <PasswordStrength password={watchedPassword} />
              </div>

              <div className="space-y-1 pt-1">
                <label className="flex items-start gap-2.5 text-xs text-muted leading-relaxed cursor-pointer select-none">
                  <input
                    type="checkbox"
                    className="mt-0.5 h-4 w-4 rounded border-border-strong accent-burgundy cursor-pointer"
                    {...register("acceptTerms")}
                  />
                  <span>
                    I confirm I am at least 18 years old and agree to the{" "}
                    <Link
                      href="/terms"
                      className="text-burgundy font-medium underline underline-offset-2"
                    >
                      Terms &amp; Conditions
                    </Link>{" "}
                    and{" "}
                    <Link
                      href="/privacy"
                      className="text-burgundy font-medium underline underline-offset-2"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>
                {errors.acceptTerms && (
                  <p className="text-xs text-error pl-6" role="alert">
                    {errors.acceptTerms.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                isLoading={verifying}
                className="mt-1"
              >
                Continue to Verification
                <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
              </Button>
            </form>

            <SocialAuthButtons
              onSelect={handleSocial}
              disabled={verifying}
              actionLabel="Register"
            />
          </motion.div>
        )}

        {step === "otp" && (
          <motion.form
            key="otp"
            onSubmit={handleVerifyOtp}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6 rounded-2xl border border-gold/45 bg-surface p-6 shadow-[var(--shadow-soft)]"
          >
            <div className="flex items-center justify-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gold-soft border border-gold/60 text-burgundy">
                <ShieldCheck className="h-7 w-7" strokeWidth={1.5} />
              </div>
            </div>

            <OtpInput
              value={otp}
              onChange={(val) => {
                setOtp(val);
                if (otpError) setOtpError("");
              }}
              error={otpError}
              disabled={verifying}
            />

            <div className="rounded-xl bg-beige/65 border border-border px-3.5 py-2.5 text-center text-xs text-muted">
              Demo preview: enter any 6 digits (e.g.,{" "}
              <button
                type="button"
                onClick={() => setOtp("123456")}
                className="font-semibold text-burgundy underline underline-offset-2 cursor-pointer"
              >
                123456
              </button>
              ) to complete verification.
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              isLoading={verifying}
            >
              Verify &amp; Enter Aurelia
              <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
            </Button>

            <div className="flex items-center justify-between gap-2 pt-2 border-t border-border text-xs">
              <button
                type="button"
                onClick={() => setStep("details")}
                className="inline-flex items-center gap-1 font-medium text-muted hover:text-charcoal cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.6} />
                Edit details
              </button>

              {resendSeconds > 0 ? (
                <span className="text-muted tabular-nums">
                  Resend code in <strong className="text-charcoal">{resendSeconds}s</strong>
                </span>
              ) : (
                <button
                  type="button"
                  onClick={handleResend}
                  className="inline-flex items-center gap-1 font-semibold text-burgundy hover:text-burgundy-dark cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.7} />
                  Resend OTP
                </button>
              )}
            </div>
          </motion.form>
        )}

        {step === "verified" && (
          <motion.div
            key="verified"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-2xl border border-gold/60 bg-surface p-8 text-center space-y-4 shadow-[var(--shadow-card)]"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success-soft border border-success/25 text-success">
              <CheckCircle2 className="h-8 w-8" strokeWidth={1.7} />
            </div>
            <h2 className="font-serif text-2xl font-semibold text-charcoal">
              Welcome to Aurelia
            </h2>
            <p className="text-sm text-muted leading-relaxed">
              Your phone number and account are verified. Taking you straight to
              your personal dashboard…
            </p>
            <div className="pt-2">
              <Link href="/dashboard">
                <Button variant="outline" size="sm">
                  Go to Dashboard now
                </Button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </AuthSplitLayout>
  );
}
