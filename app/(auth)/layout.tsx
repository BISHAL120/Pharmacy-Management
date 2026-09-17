"use client"

import React from "react"
import Link from "next/link"
import { useTheme } from "next-themes"
import {
  Activity,
  CheckCircle2,
  Lock,
  Moon,
  Pill,
  ShieldCheck,
  Sparkles,
  Sun,
  Truck,
  Users,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { theme, setTheme } = useTheme()

  return (
    <div className="flex min-h-screen w-full bg-background text-foreground">
      {/* LEFT SIDE: BRANDING & PHARMACEUTICAL SHOWCASE (Hidden on mobile/tablet, visible on lg+) */}
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden border-r border-border bg-card p-10 lg:flex">
        {/* Background gradient decorative glow */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />

        {/* Top: Logo & DGDA Badge */}
        <div className="relative z-10 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md transition-transform group-hover:scale-105">
              <Pill className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold tracking-tight text-foreground">
                  MediPharm <span className="text-primary">BD</span>
                </span>
                <Badge
                  variant="outline"
                  className="border-primary/40 bg-primary/10 text-xs font-semibold text-primary"
                >
                  v1.0.0 Cloud
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">
                Model Pharmacy Management &amp; High-Speed POS System
              </p>
            </div>
          </Link>
        </div>

        {/* Middle: Feature Highlights & Compliance Stats */}
        <div className="relative z-10 my-auto space-y-6 max-w-lg">
          <div className="space-y-2">
            <Badge className="bg-primary/20 text-primary hover:bg-primary/30 text-xs font-semibold">
              <ShieldCheck className="mr-1.5 h-3.5 w-3.5" />
              DGDA Bangladesh Model Pharmacy Standard
            </Badge>
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl leading-tight">
              Smart Counter Billing &amp; Batch Traceability.
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Engineered specifically for Bangladeshi retail pharmacies with automated FEFO
              expiry dispatching, fractional strip/box conversions, DGDA antibiotic registers,
              and customer credit ledgers (বাকির খাতা).
            </p>
          </div>

          {/* Value props cards */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-border bg-background/60 p-3.5 shadow-xs backdrop-blur-xs">
              <div className="flex items-center gap-2 font-bold text-foreground">
                <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" />
                </div>
                <span>FEFO Expiry Control</span>
              </div>
              <p className="mt-1 text-[11px] text-muted-foreground">
                Automatic earliest expiry suggestion to eliminate medicine shelf loss.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-background/60 p-3.5 shadow-xs backdrop-blur-xs">
              <div className="flex items-center gap-2 font-bold text-foreground">
                <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                  <Activity className="h-4 w-4" />
                </div>
                <span>Antibiotic Registry</span>
              </div>
              <p className="mt-1 text-[11px] text-muted-foreground">
                Mandatory BMDC doctor logging compliant with DGDA Schedule-G rules.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-background/60 p-3.5 shadow-xs backdrop-blur-xs">
              <div className="flex items-center gap-2 font-bold text-foreground">
                <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                  <Users className="h-4 w-4" />
                </div>
                <span>বাকির খাতা (Due Ledger)</span>
              </div>
              <p className="mt-1 text-[11px] text-muted-foreground">
                Manage chronic customer credit limits and partial due payment receipts.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-background/60 p-3.5 shadow-xs backdrop-blur-xs">
              <div className="flex items-center gap-2 font-bold text-foreground">
                <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300">
                  <Lock className="h-4 w-4" />
                </div>
                <span>256-bit Shift Security</span>
              </div>
              <p className="mt-1 text-[11px] text-muted-foreground">
                Cash drawer float reconciliation with audit-ready shift handover.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom: Pharmacist Quote & License Footer */}
        <div className="relative z-10 border-t border-border pt-4 text-xs text-muted-foreground">
          <div className="flex items-center justify-between">
            <span className="font-medium">
              Drug License: <strong className="font-mono text-foreground">DA-7842</strong>
            </span>
            <span className="font-medium">
              PCB Reg: <strong className="font-mono text-foreground">1409/A</strong>
            </span>
            <span>Dhanmondi, Dhaka</span>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE: AUTH PAGES CONTAINER */}
      <div className="relative flex flex-1 flex-col justify-between p-4 sm:p-8 lg:p-12 overflow-y-auto">
        {/* Top Header in Auth Area */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 lg:hidden">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Pill className="h-5 w-5" />
              </div>
              <span className="font-bold text-foreground text-sm sm:text-base">
                MediPharm <span className="text-primary">BD</span>
              </span>
            </Link>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              title="Toggle Theme (d)"
              className="h-8 w-8 rounded-lg p-0 text-muted-foreground hover:text-foreground"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4 text-slate-800" />}
            </Button>
            <Button variant="outline" size="sm" asChild className="h-8 text-xs font-semibold">
              <Link href="/">Enter POS Terminal &rarr;</Link>
            </Button>
          </div>
        </div>

        {/* Page Content Centered */}
        <div className="mx-auto my-auto w-full max-w-md py-6">
          {children}
        </div>

        {/* Footer */}
        <div className="text-center text-[11px] text-muted-foreground">
          &copy; {new Date().getFullYear()} MediPharm BD. Compliant with DGDA &amp; Bangladesh Pharmacy Council guidelines.
        </div>
      </div>
    </div>
  )
}
