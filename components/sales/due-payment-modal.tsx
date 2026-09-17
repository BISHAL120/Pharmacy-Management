"use client"

import React, { useState } from "react"
import { usePharmacy } from "@/lib/store"
import { CustomerAccount, PaymentMethodType } from "@/lib/types"
import { formatBDT } from "@/lib/utils"
import { Banknote, CheckCircle2, CreditCard, Smartphone, User, Wallet, X } from "lucide-react"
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
import { toast } from "sonner"

interface DuePaymentModalProps {
  customer: CustomerAccount | null
  isOpen: boolean
  onClose: () => void
}

export function DuePaymentModal({
  customer,
  isOpen,
  onClose,
}: DuePaymentModalProps) {
  const { settleCustomerDue } = usePharmacy()
  const [amountPaid, setAmountPaid] = useState<string>("")
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>("cash")

  React.useEffect(() => {
    if (customer) {
      setAmountPaid(customer.currentDue.toString())
    }
  }, [customer])

  if (!customer) return null

  const amountNum = Number(amountPaid) || 0
  const remainingDue = Math.max(0, customer.currentDue - amountNum)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (amountNum <= 0) return

    settleCustomerDue(customer.id, amountNum, paymentMethod)
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-base font-bold text-foreground">
            <Wallet className="h-5 w-5 text-primary" />
            Receive Customer Due Payment (বাকি পরিশোধ)
          </DialogTitle>
          <DialogDescription className="text-xs">
            Settle customer outstanding balance with official payment receipt.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="mt-2 space-y-3.5 text-xs">
          {/* CUSTOMER INFO CARD */}
          <div className="rounded-xl border border-border bg-card p-3 shadow-xs space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-bold text-foreground text-sm">{customer.name}</span>
              <span className="font-mono text-xs text-muted-foreground">{customer.phone}</span>
            </div>
            <div className="flex items-center justify-between pt-1 border-t border-border/60">
              <span className="text-muted-foreground">Current Outstanding Due:</span>
              <span className="font-mono text-sm font-extrabold text-rose-600">
                {formatBDT(customer.currentDue)}
              </span>
            </div>
          </div>

          {/* PAYMENT AMOUNT */}
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <Label className="text-xs font-semibold">Payment Amount (৳)</Label>
              <button
                type="button"
                onClick={() => setAmountPaid(customer.currentDue.toString())}
                className="text-[10px] text-primary font-bold hover:underline"
              >
                Pay Full (৳{customer.currentDue})
              </button>
            </div>
            <Input
              type="number"
              min={1}
              max={customer.currentDue}
              value={amountPaid}
              onChange={(e) => setAmountPaid(e.target.value)}
              className="h-10 font-mono text-base font-bold text-foreground"
              required
              autoFocus
            />
          </div>

          {/* REMAINING BALANCE PREVIEW */}
          <div className="flex items-center justify-between rounded-lg bg-muted/60 p-2 text-xs">
            <span className="text-muted-foreground">Remaining Balance After Payment:</span>
            <span className="font-mono font-bold text-foreground">
              {formatBDT(remainingDue)}
            </span>
          </div>

          {/* PAYMENT METHOD */}
          <div className="space-y-1">
            <Label className="text-xs font-semibold">Tender Channel</Label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: "cash" as PaymentMethodType, label: "Cash", icon: Banknote },
                { id: "bkash" as PaymentMethodType, label: "bKash", icon: Smartphone },
                { id: "card" as PaymentMethodType, label: "Card / Bank", icon: CreditCard },
              ].map((m) => {
                const Icon = m.icon
                const isSelected = paymentMethod === m.id
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPaymentMethod(m.id)}
                    className={`flex items-center justify-center gap-1.5 rounded-lg border p-2 text-xs font-semibold transition-all ${
                      isSelected
                        ? "border-primary bg-primary/10 text-primary ring-1 ring-primary"
                        : "border-border bg-card text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{m.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* ACTIONS */}
          <div className="flex items-center justify-end gap-2 border-t border-border pt-2">
            <Button type="button" variant="outline" size="sm" onClick={onClose} className="h-8 text-xs">
              Cancel
            </Button>
            <Button
              type="submit"
              size="sm"
              className="h-8 bg-primary text-xs font-bold text-primary-foreground hover:bg-primary/90"
            >
              <CheckCircle2 className="mr-1.5 h-3.5 w-3.5" />
              Confirm Payment Collection
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
