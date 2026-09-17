"use client"

import React, { useState } from "react"
import { usePharmacy } from "@/lib/store"
import { CashTransaction } from "@/lib/types"
import { formatBDT, formatDateTime } from "@/lib/utils"
import {
  AlertCircle,
  ArrowDownLeft,
  ArrowUpRight,
  Banknote,
  CheckCircle2,
  Clock,
  CreditCard,
  DoorClosed,
  DoorOpen,
  FileSpreadsheet,
  FileText,
  Lock,
  Minus,
  Plus,
  Receipt,
  RotateCcw,
  ShieldCheck,
  Smartphone,
  User,
  Wallet,
  WalletCards,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

export function ShiftRegisterView() {
  const {
    shiftRegister,
    addCashTransaction,
    closeShift,
    openShift,
  } = usePharmacy()

  // Modals state
  const [isCashFlowOpen, setIsCashFlowOpen] = useState(false)
  const [cashFlowType, setCashFlowType] = useState<"in" | "out">("out")
  const [cashFlowAmount, setCashFlowAmount] = useState("")
  const [cashFlowReason, setCashFlowReason] = useState("")
  const [cashFlowCategory, setCashFlowCategory] = useState<CashTransaction["category"]>("Petty Expense")

  const [isCloseShiftOpen, setIsCloseShiftOpen] = useState(false)
  const [actualCashCounted, setActualCashCounted] = useState("")
  const [closingNotes, setClosingNotes] = useState("")

  const [isOpenShiftModal, setIsOpenShiftModal] = useState(false)
  const [newShiftFloat, setNewShiftFloat] = useState("2000")
  const [newCashierName, setNewCashierName] = useState("Md. Tanmoy (Pharmacist)")

  const handleCashFlowSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const amt = Number(cashFlowAmount) || 0
    if (amt <= 0 || !cashFlowReason) return

    addCashTransaction(cashFlowType, amt, cashFlowReason, cashFlowCategory)
    setIsCashFlowOpen(false)
    setCashFlowAmount("")
    setCashFlowReason("")
  }

  const handleCloseShiftSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const actual = Number(actualCashCounted) || 0
    closeShift(actual, closingNotes)
    setIsCloseShiftOpen(false)
  }

  const handleOpenShiftSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const flt = Number(newShiftFloat) || 0
    openShift(flt, newCashierName)
    setIsOpenShiftModal(false)
  }

  const isOpen = shiftRegister.status === "Open"
  const actualCountNum = Number(actualCashCounted) || 0
  const previewDiscrepancy = actualCountNum - shiftRegister.expectedCash

  return (
    <div className="space-y-4">
      {/* 1. TOP HEADER & SHIFT STATUS */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-foreground">
              Cash Drawer &amp; Shift Register
            </h2>
            <Badge
              variant={isOpen ? "default" : "secondary"}
              className={`text-xs ${
                isOpen ? "bg-emerald-600 text-white animate-pulse" : "bg-muted text-muted-foreground"
              }`}
            >
              {isOpen ? "Shift Active (Open)" : "Shift Closed"}
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">
            Reconcile physical counter cash, track petty expenses, record cash float, and print cashier handover statements.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {isOpen ? (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setCashFlowType("out")
                  setIsCashFlowOpen(true)
                }}
                className="h-9 text-xs"
              >
                <Minus className="mr-1.5 h-3.5 w-3.5 text-rose-600" />
                Record Petty Cash-Out
              </Button>

              <Button
                size="sm"
                onClick={() => {
                  setActualCashCounted(shiftRegister.expectedCash.toString())
                  setIsCloseShiftOpen(true)
                }}
                className="h-9 bg-rose-600 text-xs font-bold text-white shadow-md hover:bg-rose-700"
              >
                <Lock className="mr-1.5 h-3.5 w-3.5" />
                Close Shift &amp; Handover
              </Button>
            </>
          ) : (
            <Button
              size="sm"
              onClick={() => setIsOpenShiftModal(true)}
              className="h-9 bg-primary text-xs font-bold text-primary-foreground shadow-md hover:bg-primary/90"
            >
              <DoorOpen className="mr-1.5 h-3.5 w-3.5" />
              Open New Cashier Shift
            </Button>
          )}
        </div>
      </div>

      {/* 2. SHIFT BALANCE CARDS */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {/* Starting Float */}
        <div className="rounded-2xl border border-border bg-card p-4 shadow-xs">
          <span className="text-[10px] text-muted-foreground block font-medium">
            Starting Opening Float
          </span>
          <div className="mt-1 font-mono text-xl font-extrabold text-foreground">
            {formatBDT(shiftRegister.startingFloat)}
          </div>
          <p className="text-[10px] text-muted-foreground mt-1">
            Cashier: {shiftRegister.cashierName}
          </p>
        </div>

        {/* Cash Sales Net */}
        <div className="rounded-2xl border border-border bg-card p-4 shadow-xs">
          <span className="text-[10px] text-muted-foreground block font-medium">
            Cash Sales Inflow
          </span>
          <div className="mt-1 font-mono text-xl font-extrabold text-emerald-600 dark:text-emerald-400">
            {formatBDT(shiftRegister.cashSales)}
          </div>
          <p className="text-[10px] text-muted-foreground mt-1">
            MFS/Card: {formatBDT(shiftRegister.mfsSales + shiftRegister.cardSales)}
          </p>
        </div>

        {/* Cash In / Out (Petty) */}
        <div className="rounded-2xl border border-border bg-card p-4 shadow-xs">
          <span className="text-[10px] text-muted-foreground block font-medium">
            Petty Cash In / Out
          </span>
          <div className="mt-1 font-mono text-xl font-extrabold text-foreground">
            +{formatBDT(shiftRegister.cashIn)} / -{formatBDT(shiftRegister.cashOut)}
          </div>
          <p className="text-[10px] text-muted-foreground mt-1">
            {shiftRegister.transactions.length} Cash Flow Events
          </p>
        </div>

        {/* Expected Cash in Drawer */}
        <div className="rounded-2xl border border-primary/30 bg-primary/5 p-4 shadow-xs">
          <span className="text-[10px] text-primary block font-bold">
            Expected Physical Cash in Drawer
          </span>
          <div className="mt-1 font-mono text-xl font-extrabold text-primary">
            {formatBDT(shiftRegister.expectedCash)}
          </div>
          <p className="text-[10px] text-primary/80 mt-1">
            Float + Cash Sales + In - Out
          </p>
        </div>
      </div>

      {/* 3. TENDER CHANNELS BREAKDOWN */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 text-xs">
        <div className="flex items-center gap-2 rounded-xl border border-border bg-card p-3">
          <Banknote className="h-4 w-4 text-emerald-600" />
          <div>
            <span className="text-[10px] text-muted-foreground block">Cash Tender</span>
            <span className="font-mono font-bold text-foreground">{formatBDT(shiftRegister.cashSales)}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-border bg-card p-3">
          <Smartphone className="h-4 w-4 text-pink-600" />
          <div>
            <span className="text-[10px] text-muted-foreground block">MFS (bKash/Nagad)</span>
            <span className="font-mono font-bold text-foreground">{formatBDT(shiftRegister.mfsSales)}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-border bg-card p-3">
          <CreditCard className="h-4 w-4 text-primary" />
          <div>
            <span className="text-[10px] text-muted-foreground block">POS Card</span>
            <span className="font-mono font-bold text-foreground">{formatBDT(shiftRegister.cardSales)}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-border bg-card p-3">
          <Wallet className="h-4 w-4 text-amber-600" />
          <div>
            <span className="text-[10px] text-muted-foreground block">Customer Due (বাকি)</span>
            <span className="font-mono font-bold text-foreground">{formatBDT(shiftRegister.dueSales)}</span>
          </div>
        </div>
      </div>

      {/* 4. CASH TRANSACTIONS LOG TABLE */}
      <div className="rounded-2xl border border-border bg-card shadow-xs overflow-hidden">
        <div className="border-b border-border bg-muted/40 px-4 py-3 font-bold text-xs text-foreground flex items-center justify-between">
          <span>Shift Cash In / Cash Out Log</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-border bg-muted/30 text-[10px] font-semibold text-muted-foreground uppercase">
              <tr>
                <th className="px-4 py-2.5">Time</th>
                <th className="px-4 py-2.5">Type</th>
                <th className="px-4 py-2.5">Category</th>
                <th className="px-4 py-2.5">Reason / Description</th>
                <th className="px-4 py-2.5">Recorded By</th>
                <th className="px-4 py-2.5 text-right">Amount (৳)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {shiftRegister.transactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-muted/30">
                  <td className="px-4 py-2.5 text-muted-foreground font-mono">
                    {formatDateTime(tx.timestamp)}
                  </td>
                  <td className="px-4 py-2.5">
                    <Badge
                      className={`text-[10px] ${
                        tx.type === "in"
                          ? "bg-emerald-600 text-white"
                          : "bg-rose-600 text-white"
                      }`}
                    >
                      {tx.type === "in" ? "+ Cash IN" : "- Cash OUT"}
                    </Badge>
                  </td>
                  <td className="px-4 py-2.5 font-semibold text-foreground">{tx.category}</td>
                  <td className="px-4 py-2.5 text-muted-foreground">{tx.reason}</td>
                  <td className="px-4 py-2.5 text-muted-foreground">{tx.recordedBy}</td>
                  <td
                    className={`px-4 py-2.5 text-right font-mono font-bold ${
                      tx.type === "in" ? "text-emerald-600" : "text-rose-600"
                    }`}
                  >
                    {tx.type === "in" ? "+" : "-"}
                    {formatBDT(tx.amount)}
                  </td>
                </tr>
              ))}

              {shiftRegister.transactions.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-muted-foreground">
                    No petty cash transactions recorded during this shift.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 5. MODAL: RECORD CASH FLOW */}
      {isCashFlowOpen && (
        <Dialog open={isCashFlowOpen} onOpenChange={setIsCashFlowOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-base font-bold text-foreground">
                <Banknote className="h-5 w-5 text-primary" />
                Record Petty Cash Flow
              </DialogTitle>
              <DialogDescription className="text-xs">
                Log counter cash movement (Tea/snacks, local delivery, cleaner, settlement).
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleCashFlowSubmit} className="mt-2 space-y-3 text-xs">
              <div className="space-y-1">
                <Label className="text-xs font-semibold">Cash Flow Direction</Label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setCashFlowType("in")}
                    className={`rounded-lg border p-2 font-bold text-xs ${
                      cashFlowType === "in"
                        ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                        : "border-border text-muted-foreground"
                    }`}
                  >
                    + Cash In (Deposit)
                  </button>
                  <button
                    type="button"
                    onClick={() => setCashFlowType("out")}
                    className={`rounded-lg border p-2 font-bold text-xs ${
                      cashFlowType === "out"
                        ? "border-rose-500 bg-rose-50 text-rose-700"
                        : "border-border text-muted-foreground"
                    }`}
                  >
                    - Cash Out (Expense)
                  </button>
                </div>
              </div>

              <div className="space-y-1">
                <Label className="text-xs font-semibold">Amount (৳) *</Label>
                <Input
                  type="number"
                  min={1}
                  value={cashFlowAmount}
                  onChange={(e) => setCashFlowAmount(e.target.value)}
                  placeholder="e.g. 150"
                  required
                  className="h-9 font-mono text-sm font-bold"
                />
              </div>

              <div className="space-y-1">
                <Label className="text-xs font-semibold">Category</Label>
                <Input
                  value={cashFlowCategory}
                  onChange={(e) => setCashFlowCategory(e.target.value as any)}
                  placeholder="Petty Expense / Tea / Transport"
                  className="h-8 text-xs"
                />
              </div>

              <div className="space-y-1">
                <Label className="text-xs font-semibold">Reason / Description *</Label>
                <Input
                  value={cashFlowReason}
                  onChange={(e) => setCashFlowReason(e.target.value)}
                  placeholder="e.g. Pharmacy staff afternoon tea & snacks"
                  required
                  className="h-8 text-xs"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-border">
                <Button type="button" variant="outline" size="sm" onClick={() => setIsCashFlowOpen(false)} className="h-8 text-xs">
                  Cancel
                </Button>
                <Button type="submit" size="sm" className="h-8 bg-primary text-xs font-bold text-primary-foreground hover:bg-primary/90">
                  Save Cash Movement
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      )}

      {/* 6. MODAL: CLOSE SHIFT */}
      {isCloseShiftOpen && (
        <Dialog open={isCloseShiftOpen} onOpenChange={setIsCloseShiftOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-base font-bold text-rose-600">
                <Lock className="h-5 w-5" />
                Close Cashier Shift &amp; Cash Reconciliation
              </DialogTitle>
              <DialogDescription className="text-xs">
                Count the actual physical notes in the drawer and perform handover reconciliation.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleCloseShiftSubmit} className="mt-2 space-y-3 text-xs">
              <div className="rounded-xl border border-border bg-muted/40 p-3 space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Expected Physical Cash:</span>
                  <span className="font-mono font-bold text-foreground">
                    {formatBDT(shiftRegister.expectedCash)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Cash Sales:</span>
                  <span className="font-mono text-emerald-600">{formatBDT(shiftRegister.cashSales)}</span>
                </div>
              </div>

              <div className="space-y-1">
                <Label className="text-xs font-semibold">Actual Counted Cash in Drawer (৳) *</Label>
                <Input
                  type="number"
                  value={actualCashCounted}
                  onChange={(e) => setActualCashCounted(e.target.value)}
                  className="h-10 font-mono text-base font-extrabold text-foreground"
                  required
                />
              </div>

              {/* DISCREPANCY PREVIEW */}
              <div className="flex items-center justify-between rounded-lg bg-card border border-border p-2.5">
                <span className="text-muted-foreground font-medium">Reconciliation Difference:</span>
                <span
                  className={`font-mono text-sm font-extrabold ${
                    previewDiscrepancy === 0
                      ? "text-emerald-600"
                      : previewDiscrepancy > 0
                      ? "text-blue-600"
                      : "text-rose-600"
                  }`}
                >
                  {previewDiscrepancy >= 0 ? "+" : ""}
                  {formatBDT(previewDiscrepancy)}
                  {previewDiscrepancy === 0 ? " (Balanced)" : previewDiscrepancy < 0 ? " (Shortage)" : " (Excess)"}
                </span>
              </div>

              <div className="space-y-1">
                <Label className="text-xs font-semibold">Closing &amp; Handover Notes</Label>
                <Input
                  value={closingNotes}
                  onChange={(e) => setClosingNotes(e.target.value)}
                  placeholder="e.g. Verified by Md. Tanmoy and handed over to evening cashier"
                  className="h-8 text-xs"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-border">
                <Button type="button" variant="outline" size="sm" onClick={() => setIsCloseShiftOpen(false)} className="h-8 text-xs">
                  Cancel
                </Button>
                <Button type="submit" size="sm" className="h-8 bg-rose-600 text-xs font-bold text-white hover:bg-rose-700">
                  Confirm Shift Handover &amp; Close
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      )}

      {/* 7. MODAL: OPEN SHIFT */}
      {isOpenShiftModal && (
        <Dialog open={isOpenShiftModal} onOpenChange={setIsOpenShiftModal}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-base font-bold text-foreground">
                <DoorOpen className="h-5 w-5 text-primary" />
                Open New Cashier Shift
              </DialogTitle>
              <DialogDescription className="text-xs">
                Enter starting cash float to begin recording sales.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleOpenShiftSubmit} className="mt-2 space-y-3 text-xs">
              <div className="space-y-1">
                <Label className="text-xs font-semibold">Cashier Name *</Label>
                <Input
                  value={newCashierName}
                  onChange={(e) => setNewCashierName(e.target.value)}
                  required
                  className="h-8 text-xs"
                />
              </div>

              <div className="space-y-1">
                <Label className="text-xs font-semibold">Starting Cash Float (৳) *</Label>
                <Input
                  type="number"
                  value={newShiftFloat}
                  onChange={(e) => setNewShiftFloat(e.target.value)}
                  required
                  className="h-9 font-mono text-sm font-bold"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-border">
                <Button type="button" variant="outline" size="sm" onClick={() => setIsOpenShiftModal(false)} className="h-8 text-xs">
                  Cancel
                </Button>
                <Button type="submit" size="sm" className="h-8 bg-primary text-xs font-bold text-primary-foreground hover:bg-primary/90">
                  Start Shift
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}
