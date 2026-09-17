"use client"

import React, { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  MapPin,
  Phone,
  Pill,
  ShieldCheck,
  User,
  UserCheck,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { toast } from "sonner"

export default function SignupPage() {
  const router = useRouter()

  // Form State
  const [pharmacyName, setPharmacyName] = useState("")
  const [pharmacyType, setPharmacyType] = useState("Model Pharmacy (DGDA Standard)")
  const [drugLicense, setDrugLicense] = useState("")
  const [pharmacistName, setPharmacistName] = useState("")
  const [pcbReg, setPcbReg] = useState("")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")
  const [division, setDivision] = useState("Dhaka")
  const [address, setAddress] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [agreeTerms, setAgreeTerms] = useState(true)
  const [isLoading, setIsLoading] = useState(false)

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault()

    if (!pharmacyName.trim() || !drugLicense.trim() || !phone.trim() || !password.trim()) {
      toast.error("Please fill in all mandatory fields")
      return
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match!")
      return
    }

    if (!agreeTerms) {
      toast.error("You must agree to DGDA Good Pharmacy Practice guidelines")
      return
    }

    setIsLoading(true)

    setTimeout(() => {
      setIsLoading(false)
      toast.success(`Pharmacy "${pharmacyName}" registered successfully with Drug License #${drugLicense}!`)
      router.push("/login")
    }, 900)
  }

  // Password strength check
  const passwordStrength =
    password.length > 8 ? "Strong" : password.length > 5 ? "Medium" : password.length > 0 ? "Weak" : ""

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2 text-center sm:text-left">
        <Badge variant="outline" className="border-primary/40 text-primary text-xs font-semibold">
          <Building2 className="mr-1 h-3.5 w-3.5" />
          New Pharmacy &amp; Branch Registration
        </Badge>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Register Your Pharmacy
        </h1>
        <p className="text-xs text-muted-foreground">
          Join the DGDA-compliant pharmacy cloud for POS billing, batch control, and customer ledgers.
        </p>
      </div>

      {/* REGISTRATION FORM */}
      <form onSubmit={handleSignup} className="space-y-4 text-xs">
        {/* 1. PHARMACY DETAILS */}
        <div className="rounded-2xl border border-border bg-card p-3.5 space-y-3 shadow-xs">
          <div className="font-bold text-foreground text-xs flex items-center gap-1.5 border-b border-border pb-2">
            <Building2 className="h-4 w-4 text-primary" />
            Establishment &amp; DGDA Drug License
          </div>

          <div className="space-y-1">
            <Label className="text-xs font-semibold">Pharmacy Trading Name *</Label>
            <Input
              value={pharmacyName}
              onChange={(e) => setPharmacyName(e.target.value)}
              placeholder="e.g. CarePoint Model Pharmacy &amp; Clinic"
              required
              className="h-9 text-xs"
            />
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="space-y-1">
              <Label className="text-xs font-semibold">Establishment Category</Label>
              <Input
                value={pharmacyType}
                onChange={(e) => setPharmacyType(e.target.value)}
                placeholder="Model Pharmacy / Model Medicine Shop"
                className="h-9 text-xs"
              />
            </div>

            <div className="space-y-1">
              <Label className="text-xs font-semibold">DGDA Drug License # *</Label>
              <Input
                value={drugLicense}
                onChange={(e) => setDrugLicense(e.target.value)}
                placeholder="e.g. DA-7842 or DC-9102"
                required
                className="h-9 text-xs font-mono font-semibold"
              />
            </div>
          </div>
        </div>

        {/* 2. PHARMACIST IN-CHARGE & CONTACT */}
        <div className="rounded-2xl border border-border bg-card p-3.5 space-y-3 shadow-xs">
          <div className="font-bold text-foreground text-xs flex items-center gap-1.5 border-b border-border pb-2">
            <UserCheck className="h-4 w-4 text-primary" />
            Pharmacist In-Charge (PCB) &amp; Contact
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="space-y-1">
              <Label className="text-xs font-semibold">Pharmacist Name *</Label>
              <Input
                value={pharmacistName}
                onChange={(e) => setPharmacistName(e.target.value)}
                placeholder="e.g. Md. Tanmoy"
                required
                className="h-9 text-xs"
              />
            </div>

            <div className="space-y-1">
              <Label className="text-xs font-semibold">PCB Reg Number (Pharmacy Council)</Label>
              <Input
                value={pcbReg}
                onChange={(e) => setPcbReg(e.target.value)}
                placeholder="e.g. 1409/A (Grade-A)"
                className="h-9 text-xs font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="space-y-1">
              <Label className="text-xs font-semibold">Official Mobile Number *</Label>
              <div className="relative">
                <Phone className="absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="01711-009999"
                  required
                  className="h-9 pl-8 text-xs font-mono"
                />
              </div>
            </div>

            <div className="space-y-1">
              <Label className="text-xs font-semibold">Email Address *</Label>
              <div className="relative">
                <Mail className="absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="pharmacy@gmail.com"
                  required
                  className="h-9 pl-8 text-xs"
                />
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <Label className="text-xs font-semibold">Physical Shop Address *</Label>
            <div className="relative">
              <MapPin className="absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="House 42, Road 7, Dhanmondi, Dhaka-1205"
                required
                className="h-9 pl-8 text-xs"
              />
            </div>
          </div>
        </div>

        {/* 3. PASSWORD & SECURITY */}
        <div className="rounded-2xl border border-border bg-card p-3.5 space-y-3 shadow-xs">
          <div className="font-bold text-foreground text-xs flex items-center gap-1.5 border-b border-border pb-2">
            <Lock className="h-4 w-4 text-primary" />
            Security &amp; Terminal Password
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="space-y-1">
              <Label className="text-xs font-semibold">Create Password *</Label>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="h-9 pr-8 text-xs font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                </button>
              </div>
            </div>

            <div className="space-y-1">
              <Label className="text-xs font-semibold">Confirm Password *</Label>
              <Input
                type={showPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="h-9 text-xs font-mono"
              />
            </div>
          </div>

          {password && (
            <div className="flex items-center gap-2 text-[10px]">
              <span className="text-muted-foreground">Password strength:</span>
              <span
                className={`font-bold ${
                  passwordStrength === "Strong"
                    ? "text-emerald-600"
                    : passwordStrength === "Medium"
                    ? "text-amber-600"
                    : "text-rose-600"
                }`}
              >
                {passwordStrength}
              </span>
            </div>
          )}
        </div>

        {/* 4. TERMS OF SERVICE CHECKBOX */}
        <label className="flex items-start gap-2 cursor-pointer select-none">
          <Checkbox
            checked={agreeTerms}
            onCheckedChange={(checked) => setAgreeTerms(!!checked)}
            className="mt-0.5"
          />
          <span className="text-[11px] text-muted-foreground leading-normal">
            I certify that our establishment possesses a valid DGDA Drug License and agrees to maintain
            Good Pharmacy Practice (GPP), FEFO batch rotation, and mandatory antibiotic record keeping.
          </span>
        </label>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={isLoading}
          className="h-11 w-full rounded-xl bg-primary text-sm font-bold text-primary-foreground shadow-md hover:bg-primary/90 hover:shadow-lg transition-all"
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
              Registering Pharmacy...
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              Complete Registration &amp; Open POS
              <ArrowRight className="h-4 w-4" />
            </span>
          )}
        </Button>
      </form>

      {/* LOGIN LINK */}
      <div className="rounded-xl border border-border bg-muted/40 p-3.5 text-center text-xs">
        <span className="text-muted-foreground">Already have a registered pharmacy account? </span>
        <Link href="/login" className="font-bold text-primary hover:underline">
          Log In to Terminal &rarr;
        </Link>
      </div>
    </div>
  )
}
