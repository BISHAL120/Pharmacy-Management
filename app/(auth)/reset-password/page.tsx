"use client"

import React, { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, CheckCircle2, Eye, EyeOff, Lock, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"

export default function ResetPasswordPage() {
  const router = useRouter()
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault()
    if (!password || password.length < 6) {
      toast.error("Password must be at least 6 characters long")
      return
    }
    if (password !== confirmPassword) {
      toast.error("Passwords do not match")
      return
    }

    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      setIsSuccess(true)
      toast.success("Password has been reset successfully")
    }, 700)
  }

  if (isSuccess) {
    return (
      <div className="space-y-4 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 shadow-md">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-foreground">Password Reset Successfully</h2>
          <p className="text-xs text-muted-foreground">
            You can now log in with your updated password to begin your cashier shift.
          </p>
        </div>
        <Button asChild className="h-11 w-full rounded-xl bg-primary text-sm font-bold text-primary-foreground shadow-md hover:bg-primary/90">
          <Link href="/login">Go to Login &rarr;</Link>
        </Button>
      </div>
    )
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
          <Lock className="mr-1 h-3.5 w-3.5" />
          Update Security Credentials
        </Badge>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Set New Password
        </h1>
        <p className="text-xs text-muted-foreground">
          Create a new password for your pharmacy staff terminal.
        </p>
      </div>

      <form onSubmit={handleReset} className="space-y-4 text-xs">
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold">New Password *</Label>
          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="h-10 rounded-xl pr-9 text-xs font-mono"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div className="space-y-1.5">
          <Label className="text-xs font-semibold">Confirm Password *</Label>
          <Input
            type={showPassword ? "text" : "password"}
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
          {isLoading ? "Saving Password..." : "Update Password & Continue"}
        </Button>
      </form>
    </div>
  )
}
