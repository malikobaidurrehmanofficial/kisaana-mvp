"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, KeyRound, Leaf, Loader2, Mail, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type AuthMode = "login" | "forgot" | "reset" | "otp";

const copy: Record<
  AuthMode,
  {
    title: string;
    description: string;
    action: string;
  }
> = {
  login: {
    title: "Secure officer login",
    description: "Access the Kisaana operations dashboard with your government-issued account.",
    action: "Sign in",
  },
  forgot: {
    title: "Recover password",
    description: "Enter your email address and receive a password reset OTP.",
    action: "Send OTP",
  },
  reset: {
    title: "Reset password",
    description: "Create a new password after OTP verification.",
    action: "Update password",
  },
  otp: {
    title: "OTP verification",
    description: "Enter the one-time code sent to your registered email address.",
    action: "Verify code",
  },
};

export function AuthForm({ mode }: { mode: AuthMode }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function submit() {
    setError("");
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      if (mode === "otp") {
        toast.success("OTP verified. Redirecting to dashboard is disabled for the UI demo.");
      } else {
        toast.success(`${copy[mode].action} completed for UI demonstration.`);
      }
    }, 500);
  }

  return (
    <main className="grid min-h-[100dvh] bg-background lg:grid-cols-[0.9fr_1.1fr]">
      <section className="hidden border-r bg-primary text-primary-foreground lg:flex lg:flex-col lg:justify-between lg:p-10">
        <div className="flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-lg bg-primary-foreground text-primary">
            <Leaf className="size-6" />
          </span>
          <div>
            <p className="font-heading text-lg font-semibold">Kisaana</p>
            <p className="text-sm text-primary-foreground/68">Punjab Agriculture Intelligence</p>
          </div>
        </div>
        <div className="max-w-lg space-y-4">
          <ShieldCheck className="size-10 text-primary-foreground/78" />
          <h1 className="font-heading text-4xl font-semibold tracking-tight">
            Government-grade access with clear recovery paths.
          </h1>
          <p className="leading-7 text-primary-foreground/72">
            The authentication screens are UI-only for the MVP, but they demonstrate feedback,
            error recovery, and secure language for HCI evaluation.
          </p>
        </div>
        <p className="text-sm text-primary-foreground/60">Official logo placeholder area</p>
      </section>

      <section className="flex items-center justify-center p-4 md:p-8">
        <Card className="w-full max-w-md rounded-lg">
          <CardHeader>
            <div className="mb-3 flex size-11 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              {mode === "otp" || mode === "reset" ? <KeyRound className="size-5" /> : <Mail className="size-5" />}
            </div>
            <CardTitle className="text-2xl">{copy[mode].title}</CardTitle>
            <CardDescription>{copy[mode].description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {(mode === "login" || mode === "forgot") && (
              <div className="space-y-2">
                <Label htmlFor="email">Government email</Label>
                <Input id="email" type="email" placeholder="ayesha.mahmood@punjab.gov.pk" />
                <p className="text-xs text-muted-foreground">Use your department-issued email address.</p>
              </div>
            )}
            {mode === "login" && (
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" placeholder="Enter password" />
              </div>
            )}
            {mode === "otp" && (
              <div className="space-y-2">
                <Label htmlFor="otp">One-time code</Label>
                <Input id="otp" inputMode="numeric" placeholder="6 digit code" maxLength={6} />
                <p className="text-xs text-muted-foreground">The demo accepts any 6 digit value.</p>
              </div>
            )}
            {mode === "reset" && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="new-password">New password</Label>
                  <Input id="new-password" type="password" placeholder="Minimum 8 characters" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirm-password">Confirm password</Label>
                  <Input id="confirm-password" type="password" placeholder="Repeat password" />
                </div>
              </>
            )}
            {error && <p className="text-sm font-medium text-destructive">{error}</p>}
            <Button className="w-full" onClick={submit} disabled={loading}>
              {loading ? <Loader2 className="size-4 animate-spin" /> : null}
              {copy[mode].action}
              {!loading ? <ArrowRight className="size-4" /> : null}
            </Button>
            <div className="flex flex-wrap justify-between gap-3 text-sm text-muted-foreground">
              {mode !== "login" ? <Link href="/login" className="hover:text-foreground">Back to login</Link> : null}
              {mode === "login" ? <Link href="/forgot-password" className="hover:text-foreground">Forgot password?</Link> : null}
              {mode === "forgot" ? <Link href="/otp" className="hover:text-foreground">I have an OTP</Link> : null}
              {mode === "otp" ? <Link href="/reset-password" className="hover:text-foreground">Reset password</Link> : null}
              <Link href="/" className="hover:text-foreground">Landing page</Link>
            </div>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
