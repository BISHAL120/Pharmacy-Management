"use client"

import React, { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowRight,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Mail,
  Pill,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"

export default function LoginPage() {
  const router = useRouter()
  const [identifier, setIdentifier] = useState("tanmoy@medipharm.com.bd")
  const [password, setPassword] = useState("Pharma@2026")
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [selectedRole, setSelectedRole] = useState("pharmacist")

  // Demo Profiles for fast evaluation
  const demoRoles = [
    {
      id: "pharmacist",
      roleTitle: "Grade-A Pharmacist",
      name: "Md. Tanmoy (PCB: 1409/A)",
      email: "tanmoy@medipharm.com.bd",
      password: "Pharma@2026",
      badge: "Full POS & Rx",
    },
    {
      id: "cashier",
      roleTitle: "Counter Cashier",
      name: "Abdur Rahim (Counter-01)",
      email: "cashier@medipharm.com.bd",
      password: "Cashier@2026",
      badge: "POS Only",
    },
    {
      id: "inventory",
      roleTitle: "Inventory Supervisor",
      name: "Kazi Shahin (Warehouse)",
      email: "inventory@medipharm.com.bd",
      password: "Stock@2026",
      badge: "Batches & PO",
    },
    {
      id: "owner",
      roleTitle: "Pharmacy Owner / Admin",
      name: "Dr. Rafiqul Hasan",
      email: "owner@medipharm.com.bd",
      password: "Admin@2026",
      badge: "Full Admin",
    },
  ]

  const handleSelectDemoRole = (role: typeof demoRoles[0]) => {
    setSelectedRole(role.id)
    setIdentifier(role.email)
    setPassword(role.password)
    toast.info(`Filled credentials for ${role.roleTitle}`)
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (!identifier.trim() || !password.trim()) {
      toast.error("Please enter email/staff ID and password")
      return
    }

    setIsLoading(true)

    setTimeout(() => {
      setIsLoading(false)
      toast.success("Welcome back! Shift authenticated successfully.")
      router.push("/")
    }, 800)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2 text-center sm:text-left">
        <Badge variant="outline" className="border-primary/40 text-primary text-xs font-semibold">
          <ShieldCheck className="mr-1 h-3.5 w-3.5" />
          Secure Counter Terminal Access
        </Badge>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Pharmacist &amp; Staff Login
        </h1>
        <p className="text-xs text-muted-foreground">
          Enter your registered credentials or select a quick demo staff profile below.
        </p>
      </div>

      {/* QUICK DEMO ROLE PICKER */}
      <div className="rounded-2xl border border-border bg-card p-3.5 shadow-xs space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-foreground flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            Quick Demo Staff Profiles
          </span>
          <span className="text-[10px] text-muted-foreground">Click to fill</span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {demoRoles.map((r) => {
            const isSelected = selectedRole === r.id
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => handleSelectDemoRole(r)}
                className={`rounded-xl border p-2 text-left transition-all ${
                  isSelected
                    ? "border-primary bg-primary/10 text-primary font-bold ring-1 ring-primary shadow-xs"
                    : "border-border bg-muted/40 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold leading-tight truncate">{r.roleTitle}</span>
                  <Badge variant={isSelected ? "default" : "outline"} className="text-[9px] px-1 h-3.5">
                    {r.badge}
                  </Badge>
                </div>
                <div className="mt-0.5 text-[10px] text-muted-foreground truncate">{r.name}</div>
              </button>
            )
          })}
        </div>
      </div>

      {/* LOGIN FORM */}
      <form onSubmit={handleLogin} className="space-y-4 text-xs">
        {/* Email or Phone or Staff ID */}
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold text-foreground">
            Email, Staff ID, or Mobile Number *
          </Label>
          <div className="relative">
            <Mail className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="e.g. tanmoy@medipharm.com.bd or 017..."
              required
              className="h-10 rounded-xl pl-9 text-xs"
            />
          </div>
        </div>

        {/* Password */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label className="text-xs font-semibold text-foreground">Password *</Label>
            <Link
              href="/forgot-password"
              className="text-[11px] font-semibold text-primary hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Lock className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="h-10 rounded-xl pl-9 pr-10 text-xs font-mono"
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

        {/* Remember me & Shift Active Checkbox */}
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <Checkbox
              checked={rememberMe}
              onCheckedChange={(checked) => setRememberMe(!!checked)}
            />
            <span className="text-xs text-muted-foreground">Keep my terminal shift session active</span>
          </label>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={isLoading}
          className="h-11 w-full rounded-xl bg-primary text-sm font-bold text-primary-foreground shadow-md hover:bg-primary/90 hover:shadow-lg transition-all"
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
              Authenticating Terminal...
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              Log In &amp; Open Cashier POS
              <ArrowRight className="h-4 w-4" />
            </span>
          )}
        </Button>
      </form>

      {/* SIGN UP LINK */}
      <div className="rounded-xl border border-border bg-muted/40 p-3.5 text-center text-xs">
        <span className="text-muted-foreground">Operating a new pharmacy branch or shop? </span>
        <Link href="/signup" className="font-bold text-primary hover:underline">
          Register Pharmacy &amp; License &rarr;
        </Link>
      </div>
    </div>
  )
}
