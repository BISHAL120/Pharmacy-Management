"use client"

import React, { useState, useEffect } from "react"
import { usePharmacy } from "@/lib/store"
import { PaymentBreakdown, PaymentMethodType, SaleTransaction } from "@/lib/types"
import { formatBDT } from "@/lib/utils"
import {
  AlertTriangle,
  Banknote,
  CheckCircle2,
  CreditCard,
  QrCode,
  ShieldAlert,
  Smartphone,
  User,
  Wallet,
} from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"

interface CheckoutModalProps {
  isOpen: boolean
  onClose: () => void
  onCheckoutSuccess: (transaction: SaleTransaction) => void
}

export function CheckoutModal({
  isOpen,
  onClose,
  onCheckoutSuccess,
}: CheckoutModalProps) {
  const {
    cart,
    cartGrandTotal,
    cartCustomer,
    cartDoctor,
    setCartDoctor,
    completeCheckout,
  } = usePharmacy()

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>("cash")
  const [cashTendered, setCashTendered] = useState<string>("")
  const [mfsProvider, setMfsProvider] = useState<"bkash" | "nagad" | "rocket">("bkash")
  const [mfsTrxId, setMfsTrxId] = useState<string>("")
  const [cardLast4, setCardLast4] = useState<string>("")
  const [notes, setNotes] = useState<string>("")

  // Split Payment State
  const [splitCash, setSplitCash] = useState<string>("")
  const [splitMfs, setSplitMfs] = useState<string>("")
  const [splitDue, setSplitDue] = useState<string>("")

  // Check if any cart item is an Antibiotic or Prescription-only drug
  const hasAntibiotic = cart.some((it) => it.medicine.dgdaCategory === "Antibiotic")
  const hasPrescription = cart.some(
    (it) => it.medicine.dgdaCategory === "Prescription" || it.medicine.dgdaCategory === "Antibiotic"
  )

  useEffect(() => {
    if (isOpen) {
      setCashTendered(cartGrandTotal.toString())
      setSplitCash(cartGrandTotal.toString())
      setSplitMfs("0")
      setSplitDue("0")
    }
  }, [isOpen, cartGrandTotal])

  // Calculation of change
  const tenderedNum = Number(cashTendered) || 0
  const changeDue = Math.max(0, tenderedNum - cartGrandTotal)

  const handleQuickTender = (amount: number) => {
    setCashTendered(amount.toString())
  }

  const handleProcessSale = () => {
    let payments: PaymentBreakdown[] = []
    let paidAmount = 0
    let finalChange = 0

    if (paymentMethod === "cash") {
      paidAmount = tenderedNum
      finalChange = changeDue
      payments.push({ method: "cash", amount: Math.min(paidAmount, cartGrandTotal) })
    } else if (["bkash", "nagad", "rocket"].includes(paymentMethod)) {
      paidAmount = cartGrandTotal
      finalChange = 0
      payments.push({
        method: paymentMethod,
        amount: cartGrandTotal,
        trxId: mfsTrxId.trim() || `TRX-${Date.now().toString().slice(-6)}`,
      })
    } else if (paymentMethod === "card") {
      paidAmount = cartGrandTotal
      finalChange = 0
      payments.push({
        method: "card",
        amount: cartGrandTotal,
        cardLast4: cardLast4.trim() || "4242",
      })
    } else if (paymentMethod === "due") {
      if (!cartCustomer) {
        alert("Please select a registered customer to add to Bakir Khata (Customer Due)")
        return
      }
      paidAmount = 0
      finalChange = 0
      payments.push({ method: "due", amount: cartGrandTotal })
    } else if (paymentMethod === "split") {
      const cAmt = Number(splitCash) || 0
      const mAmt = Number(splitMfs) || 0
      const dAmt = Number(splitDue) || 0

      if (cAmt + mAmt + dAmt < cartGrandTotal) {
        alert("Total split payments cannot be less than Grand Total!")
        return
      }

      if (dAmt > 0 && !cartCustomer) {
        alert("Customer due requires selecting a registered customer account.")
        return
      }

      if (cAmt > 0) payments.push({ method: "cash", amount: cAmt })
      if (mAmt > 0) payments.push({ method: mfsProvider, amount: mAmt, trxId: mfsTrxId })
      if (dAmt > 0) payments.push({ method: "due", amount: dAmt })

      paidAmount = cAmt + mAmt
      finalChange = Math.max(0, cAmt + mAmt + dAmt - cartGrandTotal)
    }

    const transaction = completeCheckout(payments, paidAmount, finalChange, notes)
    onCheckoutSuccess(transaction)
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="text-base font-bold text-foreground">
                Payment & Checkout (বিল পরিশোধ)
              </DialogTitle>
              <DialogDescription className="text-xs">
                Select payment method and issue compliant DGDA invoice.
              </DialogDescription>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-muted-foreground block">Payable Amount</span>
              <span className="font-mono text-lg font-extrabold text-primary">
                {formatBDT(cartGrandTotal)}
              </span>
            </div>
          </div>
        </DialogHeader>

        <div className="mt-2 space-y-3.5 text-xs">
          {/* ANTIBIOTIC / PRESCRIPTION WARNING & DOCTOR BMDC */}
          {hasAntibiotic && (
            <div className="rounded-xl border border-blue-200 bg-blue-50/80 p-2.5 text-blue-900 dark:border-blue-900/50 dark:bg-blue-950/40 dark:text-blue-200">
              <div className="flex items-center gap-1.5 font-bold">
                <ShieldAlert className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                DGDA Antibiotic Dispensing Rule (Schedule-G)
              </div>
              <p className="mt-0.5 text-[11px] leading-normal">
                Antibiotics require registered Doctor Name & BMDC Number recorded in the compliance log.
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <Input
                  value={cartDoctor.name}
                  onChange={(e) => setCartDoctor({ ...cartDoctor, name: e.target.value })}
                  placeholder="Doctor Name (e.g. Dr. M. Rahman)"
                  className="h-8 bg-card text-xs text-foreground"
                />
                <Input
                  value={cartDoctor.bmdc}
                  onChange={(e) => setCartDoctor({ ...cartDoctor, bmdc: e.target.value })}
                  placeholder="BMDC Reg # (e.g. A-45892)"
                  className="h-8 bg-card text-xs text-foreground"
                />
              </div>
            </div>
          )}

          {/* CUSTOMER SUMMARY CHIP */}
          <div className="flex items-center justify-between rounded-lg border border-border bg-card p-2">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-muted text-muted-foreground">
                <User className="h-4 w-4" />
              </div>
              <div>
                <span className="font-semibold text-foreground">
                  {cartCustomer ? cartCustomer.name : "Walk-in Patient (নগদ খদ্দের)"}
                </span>
                <span className="ml-2 text-[10px] text-muted-foreground">
                  {cartCustomer ? cartCustomer.phone : "No account linked"}
                </span>
              </div>
            </div>
            {cartCustomer && (
              <Badge variant="outline" className="text-[10px]">
                Due: {formatBDT(cartCustomer.currentDue)} / Limit: {formatBDT(cartCustomer.creditLimit)}
              </Badge>
            )}
          </div>

          {/* PAYMENT METHOD TABS */}
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold text-foreground">Select Payment Tender:</Label>
            <div className="grid grid-cols-5 gap-1.5">
              {[
                { id: "cash" as PaymentMethodType, label: "Cash", icon: Banknote },
                { id: "bkash" as PaymentMethodType, label: "bKash", icon: Smartphone },
                { id: "nagad" as PaymentMethodType, label: "Nagad", icon: Smartphone },
                { id: "card" as PaymentMethodType, label: "Card", icon: CreditCard },
                { id: "due" as PaymentMethodType, label: "Due (বাকি)", icon: Wallet },
              ].map((m) => {
                const Icon = m.icon
                const isSelected = paymentMethod === m.id
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPaymentMethod(m.id)}
                    className={`flex flex-col items-center justify-center rounded-xl border p-2 text-center transition-all ${
                      isSelected
                        ? "border-primary bg-primary/10 text-primary font-bold shadow-xs ring-1 ring-primary"
                        : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                    }`}
                  >
                    <Icon className="h-4 w-4 mb-1" />
                    <span className="text-[11px] leading-tight">{m.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* PAYMENT DETAILS CONTENT ACCORDING TO SELECTED METHOD */}
          {paymentMethod === "cash" && (
            <div className="space-y-3 rounded-xl border border-border bg-card p-3 shadow-xs">
              <div className="flex items-center justify-between">
                <Label className="text-xs font-semibold">Cash Tendered (টাকা গ্রহণ):</Label>
                <div className="flex items-center gap-1">
                  {[100, 500, 1000].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => handleQuickTender(amt)}
                      className="rounded bg-muted px-2 py-0.5 font-mono text-[10px] font-semibold text-foreground hover:bg-primary/20"
                    >
                      +৳{amt}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => handleQuickTender(cartGrandTotal)}
                    className="rounded bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-bold text-primary hover:bg-primary/20"
                  >
                    Exact (৳{cartGrandTotal})
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <span className="text-[10px] text-muted-foreground">Received Amount (৳)</span>
                  <Input
                    type="number"
                    value={cashTendered}
                    onChange={(e) => setCashTendered(e.target.value)}
                    className="h-10 font-mono text-base font-bold text-foreground"
                    autoFocus
                  />
                </div>
                <div className="space-y-1 rounded-lg bg-muted/50 p-2 text-right">
                  <span className="text-[10px] text-muted-foreground block">Change Return (ফেরত)</span>
                  <span
                    className={`font-mono text-base font-extrabold ${
                      changeDue > 0 ? "text-emerald-600 dark:text-emerald-400" : "text-foreground"
                    }`}
                  >
                    {formatBDT(changeDue)}
                  </span>
                </div>
              </div>
            </div>
          )}

          {(paymentMethod === "bkash" || paymentMethod === "nagad") && (
            <div className="space-y-3 rounded-xl border border-border bg-card p-3 shadow-xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-bold text-foreground">
                  <Smartphone className="h-4 w-4 text-pink-600" />
                  {paymentMethod.toUpperCase()} Merchant Checkout
                </div>
                <Badge variant="secondary" className="font-mono text-[10px]">
                  Merchant: 01711-000999
                </Badge>
              </div>

              <div className="space-y-1">
                <Label className="text-xs font-semibold">Transaction ID (TrxID) *</Label>
                <Input
                  value={mfsTrxId}
                  onChange={(e) => setMfsTrxId(e.target.value)}
                  placeholder="e.g. 9KD4J7LP2"
                  className="h-9 font-mono text-xs"
                />
              </div>
            </div>
          )}

          {paymentMethod === "card" && (
            <div className="space-y-3 rounded-xl border border-border bg-card p-3 shadow-xs">
              <div className="flex items-center justify-between font-bold text-foreground">
                <div className="flex items-center gap-2">
                  <CreditCard className="h-4 w-4 text-primary" />
                  POS Card Terminal (Visa / Mastercard)
                </div>
              </div>
              <div className="space-y-1">
                <Label className="text-xs font-semibold">Card Last 4 Digits</Label>
                <Input
                  value={cardLast4}
                  onChange={(e) => setCardLast4(e.target.value)}
                  placeholder="e.g. 4242"
                  maxLength={4}
                  className="h-9 font-mono text-xs"
                />
              </div>
            </div>
          )}

          {paymentMethod === "due" && (
            <div className="space-y-2 rounded-xl border border-amber-300 bg-amber-50/70 p-3 text-amber-950 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
              <div className="flex items-center gap-2 font-bold">
                <Wallet className="h-4 w-4 text-amber-600" />
                Add to Customer Bakir Khata (বাকির খাতা)
              </div>
              {cartCustomer ? (
                <div className="space-y-1 text-xs">
                  <p>
                    Customer: <strong>{cartCustomer.name}</strong> ({cartCustomer.phone})
                  </p>
                  <p>
                    Current Due: <strong>{formatBDT(cartCustomer.currentDue)}</strong> • New Due After Sale:{" "}
                    <strong>{formatBDT(cartCustomer.currentDue + cartGrandTotal)}</strong>
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    Credit limit: {formatBDT(cartCustomer.creditLimit)}
                  </p>
                </div>
              ) : (
                <div className="text-xs text-rose-600 font-semibold">
                  ⚠️ No customer selected! Please close this modal, select a customer from &quot;Customer (F4)&quot;, and try again.
                </div>
              )}
            </div>
          )}

          {/* NOTES */}
          <div className="space-y-1">
            <Label className="text-[11px] text-muted-foreground">Sale Notes / Remarks (Optional)</Label>
            <Input
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Prescribed for 7 days fever course"
              className="h-8 text-xs"
            />
          </div>

          {/* ACTIONS */}
          <div className="flex items-center justify-between border-t border-border pt-3">
            <Button variant="outline" size="sm" onClick={onClose} className="h-9 text-xs">
              Cancel
            </Button>
            <Button
              size="sm"
              onClick={handleProcessSale}
              disabled={paymentMethod === "due" && !cartCustomer}
              className="h-9 bg-primary px-5 text-xs font-bold text-primary-foreground shadow-md hover:bg-primary/90"
            >
              <CheckCircle2 className="mr-1.5 h-4 w-4" />
              Complete Sale & Print Receipt (F2)
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
