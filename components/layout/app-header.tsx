"use client"

import React, { useState } from "react"
import { usePharmacy } from "@/lib/store"
import { useTheme } from "next-themes"
import { formatBDT } from "@/lib/utils"
import {
  Activity,
  Bell,
  CheckCircle2,
  Clock,
  HelpCircle,
  Lock,
  Moon,
  PauseCircle,
  Pill,
  ShieldCheck,
  Sun,
  User,
  Zap,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface AppHeaderProps {
  onNavigateToPOS?: () => void
  onNavigateToRegister?: () => void
  onOpenHoldModal?: () => void
}

export function AppHeader({
  onNavigateToPOS,
  onNavigateToRegister,
  onOpenHoldModal,
}: AppHeaderProps) {
  const { theme, setTheme } = useTheme()
  const { shiftRegister, parkedCarts, medicines } = usePharmacy()
  const [showShortcutsModal, setShowShortcutsModal] = useState(false)

  // Near expiry & low stock counts
  const now = new Date()
  const nearExpiryCount = medicines.reduce((acc, med) => {
    const near = med.batches.filter((b) => {
      if (b.isQuarantined) return false
      const exp = new Date(b.expiryDate)
      const diffDays = Math.ceil((exp.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
      return diffDays <= 90
    })
    return acc + near.length
  }, 0)

  const lowStockCount = medicines.filter((med) => {
    const totalUnits = med.batches.reduce((sum, b) => sum + (b.isQuarantined ? 0 : b.quantityUnits), 0)
    return totalUnits <= med.minStockAlert
  }).length

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-border bg-card/80 px-4 backdrop-blur-md transition-colors lg:px-6">
      {/* LEFT: Branding & DGDA License Badge */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md">
          <Pill className="h-5 w-5" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-base font-bold tracking-tight text-foreground sm:text-lg">
              MediPharm <span className="text-primary">BD</span>
            </h1>
            <Badge
              variant="outline"
              className="hidden items-center gap-1 border-primary/40 bg-primary/10 text-xs font-medium text-primary sm:inline-flex"
            >
              <ShieldCheck className="h-3 w-3" />
              DGDA Model Pharmacy
            </Badge>
          </div>
          <p className="hidden text-xs text-muted-foreground md:block">
            Lic: <span className="font-mono font-medium">DA-7842</span> • PCB Reg:{" "}
            <span className="font-mono font-medium">1409/A</span> • Dhanmondi, Dhaka
          </p>
        </div>
      </div>

      {/* RIGHT: Shift Status, Alerts, Hotkeys & Theme Toggle */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Parked Carts indicator */}
        {parkedCarts.length > 0 && (
          <Button
            variant="outline"
            size="sm"
            onClick={onOpenHoldModal}
            className="flex items-center gap-1.5 border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-300"
          >
            <PauseCircle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            <span className="font-semibold">{parkedCarts.length}</span>
            <span className="hidden sm:inline">Parked Bills</span>
          </Button>
        )}

        {/* Shift Cash Register Indicator */}
        <Button
          variant="outline"
          size="sm"
          onClick={onNavigateToRegister}
          className="hidden items-center gap-2 border-border bg-background hover:border-primary/50 md:flex"
        >
          <div
            className={`h-2.5 w-2.5 rounded-full ${
              shiftRegister.status === "Open" ? "bg-emerald-500 animate-pulse" : "bg-rose-500"
            }`}
          />
          <div className="text-left text-xs">
            <div className="font-semibold leading-tight text-foreground">
              {shiftRegister.status === "Open" ? "Shift Active" : "Shift Closed"}
            </div>
            <div className="font-mono text-[10px] text-muted-foreground">
              Drawer: {formatBDT(shiftRegister.expectedCash)}
            </div>
          </div>
        </Button>

        {/* Alerts Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative h-9 w-9 rounded-lg">
              <Bell className="h-4 w-4" />
              {(nearExpiryCount > 0 || lowStockCount > 0) && (
                <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-rose-600"></span>
                </span>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80 p-2">
            <DropdownMenuLabel className="flex items-center justify-between text-xs font-semibold">
              <span>System & Regulatory Alerts</span>
              <Badge variant="secondary" className="text-[10px]">
                {nearExpiryCount + lowStockCount} Pending
              </Badge>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <div className="space-y-1 py-1 text-xs">
              {nearExpiryCount > 0 && (
                <DropdownMenuItem className="flex items-start gap-2 rounded-md p-2 hover:bg-muted">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                  <div>
                    <p className="font-medium text-foreground">
                      {nearExpiryCount} batches expiring soon
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      Review FEFO schedule for company returns
                    </p>
                  </div>
                </DropdownMenuItem>
              )}
              {lowStockCount > 0 && (
                <DropdownMenuItem className="flex items-start gap-2 rounded-md p-2 hover:bg-muted">
                  <Activity className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                  <div>
                    <p className="font-medium text-foreground">
                      {lowStockCount} items below min threshold
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      Generate purchase orders for replenishment
                    </p>
                  </div>
                </DropdownMenuItem>
              )}
              <DropdownMenuItem className="flex items-start gap-2 rounded-md p-2 hover:bg-muted">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <div>
                  <p className="font-medium text-foreground">Cold chain normal (4.5°C)</p>
                  <p className="text-[11px] text-muted-foreground">
                    Insulin & vaccine temperature logged today
                  </p>
                </div>
              </DropdownMenuItem>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Keyboard Shortcuts Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setShowShortcutsModal(true)}
          title="Keyboard Shortcuts (?)"
          className="h-9 w-9 rounded-lg text-muted-foreground hover:text-foreground"
        >
          <HelpCircle className="h-4 w-4" />
        </Button>

        {/* Dark/Light Mode Switcher */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          title="Toggle Dark Mode (d)"
          className="h-9 w-9 rounded-lg text-muted-foreground hover:text-foreground"
        >
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>

        {/* Pharmacist Profile Dropdown with Auth Links */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="ml-1 flex items-center gap-2 border-l border-border pl-2 sm:pl-3 hover:opacity-80 transition-opacity">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                <User className="h-4 w-4" />
              </div>
              <div className="hidden text-left sm:block">
                <div className="text-xs font-semibold leading-tight text-foreground">
                  {shiftRegister.cashierName || "Md. Tanmoy"}
                </div>
                <div className="text-[10px] text-muted-foreground">Pharmacist (Grade-A)</div>
              </div>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 p-2 text-xs">
            <DropdownMenuLabel>
              <div className="font-bold text-foreground">{shiftRegister.cashierName || "Md. Tanmoy"}</div>
              <div className="text-[10px] text-muted-foreground font-normal">PCB Reg: 1409/A • Grade-A</div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <a href="/login" className="flex items-center gap-2 cursor-pointer">
                <User className="h-3.5 w-3.5 text-primary" />
                <span>Switch Staff / Log In</span>
              </a>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <a href="/signup" className="flex items-center gap-2 cursor-pointer">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                <span>Register New Branch</span>
              </a>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <a href="/verify-otp" className="flex items-center gap-2 cursor-pointer">
                <Lock className="h-3.5 w-3.5 text-amber-600" />
                <span>2FA Security Verification</span>
              </a>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <a href="/login" className="flex items-center gap-2 text-rose-600 cursor-pointer">
                <Lock className="h-3.5 w-3.5" />
                <span>Lock Terminal / Log Out</span>
              </a>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Keyboard Shortcuts Modal */}
      <Dialog open={showShortcutsModal} onOpenChange={setShowShortcutsModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-base">
              <Zap className="h-5 w-5 text-primary" />
              Cashier & POS Hotkeys
            </DialogTitle>
            <DialogDescription>
              Accelerate counter sales using direct keyboard commands.
            </DialogDescription>
          </DialogHeader>
          <div className="divide-y divide-border text-xs">
            <div className="flex items-center justify-between py-2">
              <span className="text-foreground">Focus Product Search</span>
              <kbd className="rounded border border-border bg-muted px-2 py-0.5 font-mono text-xs shadow-xs">
                F1 / /
              </kbd>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-foreground">Proceed to Checkout & Pay</span>
              <kbd className="rounded border border-border bg-muted px-2 py-0.5 font-mono text-xs shadow-xs">
                F2 / Enter
              </kbd>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-foreground">Park Active Bill (Hold Cart)</span>
              <kbd className="rounded border border-border bg-muted px-2 py-0.5 font-mono text-xs shadow-xs">
                F3
              </kbd>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-foreground">Select Customer (Bakir Khata)</span>
              <kbd className="rounded border border-border bg-muted px-2 py-0.5 font-mono text-xs shadow-xs">
                F4
              </kbd>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-foreground">Add Bengali Dosage Instruction</span>
              <kbd className="rounded border border-border bg-muted px-2 py-0.5 font-mono text-xs shadow-xs">
                F7
              </kbd>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-foreground">Open Shift Register</span>
              <kbd className="rounded border border-border bg-muted px-2 py-0.5 font-mono text-xs shadow-xs">
                F8
              </kbd>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-foreground">Toggle Dark/Light Mode</span>
              <kbd className="rounded border border-border bg-muted px-2 py-0.5 font-mono text-xs shadow-xs">
                d
              </kbd>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </header>
  )
}
