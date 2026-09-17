"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  KeyRound,
  Lock,
  Mail,
  Phone,
  RotateCcw,
  ShieldCheck,
  Smartphone,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
} from "@/components/ui/input-otp"
import { toast } from "sonner"

export default function ForgotPasswordPage() {
  const router = useRouter()

  // Steps: 1 = Request Code, 2 = Verify OTP, 3 = New Password, 4 = Success
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1)
  const [identifier, setIdentifier] = useState("01711-009999")
  const [otpCode, setOtpCode] = useState("784210")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [timerSeconds, setTimerSeconds] = useState(45)
  const [isLoading, setIsLoading] = useState(false)

  // Timer countdown for OTP resend
  useEffect(() => {
    if (step === 2 && timerSeconds > 0) {
      const interval = setInterval(() => {
        setTimerSeconds((prev) => prev - 1)
      }, 1000)
      return () => clearInterval(interval)
    }
  }, [step, timerSeconds])

  // Step 1: Send OTP
  const handleSendCode = (e: React.FormEvent) => {
    e.preventDefault()
    if (!identifier.trim()) {
      toast.error("Please enter your registered mobile number or email")
      return
    }

    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      setStep(2)
      setTimerSeconds(45)
      toast.success(`6-digit verification code sent to ${identifier} via SMS`)
    }, 700)
  }

  // Step 2: Verify OTP
  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault()
    if (otpCode.length !== 6) {
      toast.error("Please enter the complete 6-digit OTP code")
      return
    }

    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      setStep(3)
      toast.success("OTP verified successfully. Set your new password.")
    }, 700)
  }

  // Step 3: Reset Password
  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newPassword || newPassword.length < 6) {
      toast.error("Password must be at least 6 characters long")
      return
    }
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match")
      return
    }

    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      setStep(4)
      toast.success("Your password has been successfully reset!")
    }, 800)
  }

  return (
    <div className="space-y-6">
      {/* Back Link */}
      {step !== 4 && (
        <Link
          href="/login"
          className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground font-semibold"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Log In
        </Link>
      )}

      {/* STEP 1: ENTER MOBILE / EMAIL */}
      {step === 1 && (
        <div className="space-y-4">
          <div className="space-y-2">
            <Badge variant="outline" className="border-primary/40 text-primary text-xs font-semibold">
              <KeyRound className="mr-1 h-3.5 w-3.5" />
              Pharmacist Account Recovery
            </Badge>
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Forgot Your Password?
            </h1>
            <p className="text-xs text-muted-foreground">
              Enter your registered mobile number or email address to receive an instant 6-digit OTP verification code.
            </p>
          </div>

          <form onSubmit={handleSendCode} className="space-y-4 text-xs">
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-foreground">
                Registered Mobile Number or Email *
              </Label>
              <div className="relative">
                <Smartphone className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="e.g. 01711-009999 or pharmacist@medipharm.com"
                  required
                  className="h-10 rounded-xl pl-9 text-xs font-mono"
                  autoFocus
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="h-11 w-full rounded-xl bg-primary text-sm font-bold text-primary-foreground shadow-md hover:bg-primary/90 transition-all"
            >
              {isLoading ? (
                "Sending Verification Code..."
              ) : (
                <span className="flex items-center justify-center gap-2">
                  Send 6-Digit OTP Code
                  <ArrowRight className="h-4 w-4" />
                </span>
              )}
            </Button>
          </form>
        </div>
      )}

      {/* STEP 2: VERIFY OTP */}
      {step === 2 && (
        <div className="space-y-4">
          <div className="space-y-2">
            <Badge variant="outline" className="border-primary/40 text-primary text-xs font-semibold">
              <ShieldCheck className="mr-1 h-3.5 w-3.5" />
              Step 2 of 3: SMS Verification
            </Badge>
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Enter 6-Digit OTP
            </h1>
            <p className="text-xs text-muted-foreground">
              We have dispatched an SMS OTP to <strong className="text-foreground font-mono">{identifier}</strong>.
            </p>
          </div>

          <form onSubmit={handleVerifyOtp} className="space-y-4 text-xs">
            <div className="flex flex-col items-center justify-center space-y-2 py-3">
              <Label className="text-xs font-semibold text-muted-foreground">
                6-Digit Security PIN
              </Label>
              <InputOTP
                maxLength={6}
                value={otpCode}
                onChange={(val) => setOtpCode(val)}
              >
                <InputOTPGroup>
                  <InputOTPSlot index={0} className="h-12 w-11 text-base font-bold font-mono" />
                  <InputOTPSlot index={1} className="h-12 w-11 text-base font-bold font-mono" />
                  <InputOTPSlot index={2} className="h-12 w-11 text-base font-bold font-mono" />
                </InputOTPGroup>
                <InputOTPSeparator />
                <InputOTPGroup>
                  <InputOTPSlot index={3} className="h-12 w-11 text-base font-bold font-mono" />
                  <InputOTPSlot index={4} className="h-12 w-11 text-base font-bold font-mono" />
                  <InputOTPSlot index={5} className="h-12 w-11 text-base font-bold font-mono" />
                </InputOTPGroup>
              </InputOTP>
            </div>

            {/* Resend Timer */}
            <div className="text-center text-xs">
              {timerSeconds > 0 ? (
                <span className="text-muted-foreground">
                  Resend code in <strong className="font-mono text-foreground">00:{timerSeconds.toString().padStart(2, "0")}</strong>
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setTimerSeconds(45)
                    toast.success("New OTP code sent!")
                  }}
                  className="font-bold text-primary hover:underline"
                >
                  Resend OTP Code via SMS
                </button>
              )}
            </div>

            <Button
              type="submit"
              disabled={isLoading || otpCode.length !== 6}
              className="h-11 w-full rounded-xl bg-primary text-sm font-bold text-primary-foreground shadow-md hover:bg-primary/90 transition-all"
            >
              {isLoading ? "Verifying PIN..." : "Verify Code & Proceed"}
            </Button>
          </form>
        </div>
      )}

      {/* STEP 3: NEW PASSWORD */}
      {step === 3 && (
        <div className="space-y-4">
          <div className="space-y-2">
            <Badge variant="outline" className="border-primary/40 text-primary text-xs font-semibold">
              <Lock className="mr-1 h-3.5 w-3.5" />
              Step 3 of 3: New Password
            </Badge>
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Create New Password
            </h1>
            <p className="text-xs text-muted-foreground">
              Please enter your new strong password for your staff terminal account.
            </p>
          </div>

          <form onSubmit={handleResetPassword} className="space-y-4 text-xs">
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold">New Password *</Label>
              <Input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="h-10 rounded-xl text-xs font-mono"
                autoFocus
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-semibold">Confirm New Password *</Label>
              <Input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="h-10 rounded-xl text-xs font-mono"
              />
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="h-11 w-full rounded-xl bg-primary text-sm font-bold text-primary-foreground shadow-md hover:bg-primary/90 transition-all"
            >
              {isLoading ? "Updating Password..." : "Save Password & Finish"}
            </Button>
          </form>
        </div>
      )}

      {/* STEP 4: SUCCESS CONFIRMATION */}
      {step === 4 && (
        <div className="space-y-4 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 shadow-md">
            <CheckCircle2 className="h-9 w-9" />
          </div>

          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-foreground">Password Reset Complete!</h2>
            <p className="text-xs text-muted-foreground max-w-sm mx-auto">
              Your staff credentials have been updated securely. You can now log into your POS terminal.
            </p>
          </div>

          <Button
            asChild
            className="h-11 w-full rounded-xl bg-primary text-sm font-bold text-primary-foreground shadow-md hover:bg-primary/90"
          >
            <Link href="/login">
              Log In to POS Terminal &rarr;
            </Link>
          </Button>
        </div>
      )}
    </div>
  )
}
