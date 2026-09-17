"use client"

import React, { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldCheck, Smartphone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
} from "@/components/ui/input-otp"
import { toast } from "sonner"

export default function VerifyOtpPage() {
  const router = useRouter()
  const [otpCode, setOtpCode] = useState("140926")
  const [isLoading, setIsLoading] = useState(false)

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault()
    if (otpCode.length !== 6) {
      toast.error("Please enter the 6-digit security PIN")
      return
    }

    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      toast.success("Two-Factor Authentication verified. Access granted!")
      router.push("/")
    }, 700)
  }

  return (
    <div className="space-y-6">
      <Link
        href="/login"
        className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground font-semibold"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Log In
      </Link>

      <div className="space-y-2">
        <Badge variant="outline" className="border-primary/40 text-primary text-xs font-semibold">
          <ShieldCheck className="mr-1 h-3.5 w-3.5" />
          Two-Factor Authentication (2FA)
        </Badge>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Pharmacist 2FA Verification
        </h1>
        <p className="text-xs text-muted-foreground">
          Enter the 6-digit verification code sent to your registered mobile device to authorize POS terminal access.
        </p>
      </div>

      <form onSubmit={handleVerify} className="space-y-4 text-xs">
        <div className="flex flex-col items-center justify-center space-y-2 py-4">
          <Label className="text-xs font-semibold text-muted-foreground">
            Security PIN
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

        <Button
          type="submit"
          disabled={isLoading || otpCode.length !== 6}
          className="h-11 w-full rounded-xl bg-primary text-sm font-bold text-primary-foreground shadow-md hover:bg-primary/90 transition-all"
        >
          {isLoading ? (
            "Verifying 2FA PIN..."
          ) : (
            <span className="flex items-center justify-center gap-2">
              Authorize Terminal &amp; Open POS
              <ArrowRight className="h-4 w-4" />
            </span>
          )}
        </Button>
      </form>

      <div className="text-center text-xs text-muted-foreground">
        Didn&apos;t receive SMS code?{" "}
        <button
          type="button"
          onClick={() => toast.success("New 2FA code sent to your phone.")}
          className="font-bold text-primary hover:underline"
        >
          Resend Code
        </button>
      </div>
    </div>
  )
}
