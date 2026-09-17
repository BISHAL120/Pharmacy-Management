"use client"

import React, { useState } from "react"
import { usePharmacy } from "@/lib/store"
import { CartItem, PackagingUnit, Medicine } from "@/lib/types"
import { formatBDT, getExpiryStatus } from "@/lib/utils"
import {
  AlertCircle,
  Check,
  ChevronDown,
  FileText,
  Layers,
  Minus,
  PauseCircle,
  Percent,
  Pill,
  Plus,
  Receipt,
  RotateCcw,
  ShieldAlert,
  ShoppingCart,
  Sparkles,
  Trash2,
  User,
  UserPlus,
  Wallet,
  Zap,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface POSCartProps {
  onOpenBatchModal: (item: CartItem) => void
  onOpenDosageModal: (item: CartItem) => void
  onOpenCustomerModal: () => void
  onOpenHoldModal: () => void
  onOpenCheckoutModal: () => void
}

export function POSCart({
  onOpenBatchModal,
  onOpenDosageModal,
  onOpenCustomerModal,
  onOpenHoldModal,
  onOpenCheckoutModal,
}: POSCartProps) {
  const {
    cart,
    cartCustomer,
    cartSubtotal,
    cartDiscountTotal,
    cartVatTotal,
    cartGrandTotal,
    billDiscountPercent,
    setBillDiscountPercent,
    updateCartItemQty,
    updateCartItemUnit,
    updateCartItemDiscount,
    removeFromCart,
    clearCart,
    parkActiveCart,
  } = usePharmacy()

  const [customBillDiscount, setCustomBillDiscount] = useState<string>(
    billDiscountPercent.toString()
  )

  const hasAntibiotic = cart.some((it) => it.medicine.dgdaCategory === "Antibiotic")

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-border bg-card shadow-sm">
      {/* 1. TOP: CUSTOMER & PRESCRIPTION BAR */}
      <div className="border-b border-border p-3 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingCart className="h-4 w-4 text-primary" />
            <h2 className="text-sm font-bold text-foreground">Active Register Cart</h2>
            <Badge variant="secondary" className="text-[10px] font-bold">
              {cart.length} Items
            </Badge>
          </div>

          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={onOpenHoldModal}
              title="Park / Hold Bill (F3)"
              className="h-7 px-2 text-xs text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-950/40"
            >
              <PauseCircle className="mr-1 h-3.5 w-3.5" />
              Hold (F3)
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={clearCart}
              disabled={cart.length === 0}
              title="Clear all cart items"
              className="h-7 px-2 text-xs text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>

        {/* Customer Attachment Banner */}
        <div
          onClick={onOpenCustomerModal}
          className="flex cursor-pointer items-center justify-between rounded-xl border border-border bg-muted/40 p-2 text-xs transition-colors hover:border-primary/50"
        >
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-card text-foreground shadow-xs">
              <User className="h-3.5 w-3.5 text-primary" />
            </div>
            <div>
              <div className="font-semibold text-foreground leading-tight">
                {cartCustomer ? cartCustomer.name : "Walk-in Patient (নগদ খদ্দের)"}
              </div>
              <div className="text-[10px] text-muted-foreground">
                {cartCustomer ? (
                  <span>
                    Due: <strong className="text-rose-600">{formatBDT(cartCustomer.currentDue)}</strong> • {cartCustomer.phone}
                  </span>
                ) : (
                  "Click to select customer / Bakir Khata (F4)"
                )}
              </div>
            </div>
          </div>

          <Badge variant="outline" className="text-[10px]">
            {cartCustomer ? "Change" : "+ Select"}
          </Badge>
        </div>

        {/* Antibiotic warning if present */}
        {hasAntibiotic && (
          <div className="flex items-center gap-1.5 rounded-lg bg-blue-50 px-2 py-1 text-[11px] font-medium text-blue-800 dark:bg-blue-950/50 dark:text-blue-200">
            <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-blue-600" />
            <span>Antibiotic detected: Doctor BMDC will be recorded.</span>
          </div>
        )}
      </div>

      {/* 2. MIDDLE: CART ITEMS LIST */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
        {cart.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center py-12 text-center text-muted-foreground">
            <ShoppingCart className="h-10 w-10 text-muted-foreground/40" />
            <p className="mt-3 text-sm font-semibold text-foreground">Your cart is empty</p>
            <p className="mt-1 text-xs">
              Search medicines or scan barcode to add items to bill.
            </p>
          </div>
        ) : (
          cart.map((item) => {
            const batchInfo = item.medicine.batches.find(
              (b) => b.batchNumber === item.selectedBatchNumber
            )
            const expiry = batchInfo ? getExpiryStatus(batchInfo.expiryDate) : null

            return (
              <div
                key={item.cartItemId}
                className="rounded-xl border border-border bg-card p-2.5 shadow-xs transition-all hover:border-border/80"
              >
                {/* Top Row: Title & Remove */}
                <div className="flex items-start justify-between gap-1">
                  <div>
                    <div className="flex items-center gap-1.5 font-bold text-foreground">
                      <span>{item.medicine.brandName}</span>
                      <span className="text-[11px] font-normal text-muted-foreground">
                        {item.medicine.strength}
                      </span>
                    </div>
                    <div className="text-[10px] text-muted-foreground line-clamp-1">
                      {item.medicine.genericName}
                    </div>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.cartItemId)}
                    className="text-muted-foreground hover:text-rose-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Middle Row: Unit Toggle & Quantity Stepper */}
                <div className="mt-2 flex items-center justify-between gap-2">
                  {/* Fractional Unit Switcher */}
                  <div className="flex items-center rounded-lg border border-border bg-muted p-0.5 text-[10px] font-semibold">
                    {(["box", "strip", "pcs"] as PackagingUnit[]).map((unit) => (
                      <button
                        key={unit}
                        type="button"
                        onClick={() => updateCartItemUnit(item.cartItemId, unit)}
                        className={`rounded px-1.5 py-0.5 capitalize transition-all ${
                          item.unitType === unit
                            ? "bg-card text-foreground shadow-xs font-bold"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {unit}
                      </button>
                    ))}
                  </div>

                  {/* Qty Stepper */}
                  <div className="flex items-center gap-1">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateCartItemQty(item.cartItemId, item.quantity - 1)}
                      className="h-7 w-7 p-0"
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <Input
                      type="number"
                      min={1}
                      value={item.quantity}
                      onChange={(e) =>
                        updateCartItemQty(item.cartItemId, parseInt(e.target.value) || 1)
                      }
                      className="h-7 w-12 text-center font-mono text-xs font-bold"
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateCartItemQty(item.cartItemId, item.quantity + 1)}
                      className="h-7 w-7 p-0"
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>

                  {/* Line Total */}
                  <div className="text-right">
                    <div className="font-mono text-xs font-extrabold text-foreground">
                      {formatBDT(item.totalPrice)}
                    </div>
                    <div className="text-[9px] text-muted-foreground">
                      @{formatBDT(item.unitPrice)}
                    </div>
                  </div>
                </div>

                {/* Bottom Row: Batch Chip & Bengali Dosage Chip */}
                <div className="mt-2 flex items-center justify-between border-t border-border/60 pt-1.5 text-[10px]">
                  {/* Batch Selector Trigger */}
                  <button
                    type="button"
                    onClick={() => onOpenBatchModal(item)}
                    className="flex items-center gap-1 rounded bg-muted px-1.5 py-0.5 text-muted-foreground hover:bg-primary/10 hover:text-primary"
                  >
                    <Layers className="h-3 w-3" />
                    <span>#{item.selectedBatchNumber}</span>
                    {expiry && (
                      <span className="font-mono text-[9px]" style={{ color: expiry.colorVar }}>
                        ({expiry.daysLeft}d)
                      </span>
                    )}
                  </button>

                  {/* Dosage Instruction Trigger */}
                  <button
                    type="button"
                    onClick={() => onOpenDosageModal(item)}
                    className={`flex items-center gap-1 rounded px-1.5 py-0.5 ${
                      item.dosageInstruction
                        ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 font-semibold"
                        : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
                    }`}
                  >
                    <FileText className="h-3 w-3" />
                    <span className="max-w-[140px] truncate">
                      {item.dosageInstruction || "+ Dosage (বাংলা)"}
                    </span>
                  </button>
                </div>
              </div>
            )
          })
        )}
      </div>

      {/* 3. BOTTOM: SUMMARY & CHECKOUT BUTTON */}
      <div className="border-t border-border bg-card p-3 space-y-2">
        {/* Bill Discount & Summary breakdown */}
        <div className="space-y-1 text-xs">
          <div className="flex justify-between text-muted-foreground">
            <span>Subtotal</span>
            <span className="font-mono font-medium text-foreground">
              {formatBDT(cartSubtotal)}
            </span>
          </div>

          <div className="flex items-center justify-between text-muted-foreground">
            <span className="flex items-center gap-1">
              Discount (%):
              <Input
                type="number"
                min={0}
                max={100}
                value={customBillDiscount}
                onChange={(e) => {
                  setCustomBillDiscount(e.target.value)
                  setBillDiscountPercent(Number(e.target.value) || 0)
                }}
                className="h-6 w-14 font-mono text-xs"
              />
            </span>
            <span className="font-mono text-rose-600 font-medium">
              -{formatBDT(cartDiscountTotal)}
            </span>
          </div>

          {cartVatTotal > 0 && (
            <div className="flex justify-between text-muted-foreground">
              <span>VAT</span>
              <span className="font-mono font-medium text-foreground">
                +{formatBDT(cartVatTotal)}
              </span>
            </div>
          )}

          <div className="flex items-baseline justify-between border-t border-border pt-1.5">
            <span className="text-sm font-bold text-foreground">Grand Total</span>
            <span className="font-mono text-xl font-extrabold text-primary">
              {formatBDT(cartGrandTotal)}
            </span>
          </div>
        </div>

        {/* PAY & CHECKOUT BUTTON */}
        <Button
          size="lg"
          disabled={cart.length === 0}
          onClick={onOpenCheckoutModal}
          className="h-12 w-full rounded-xl bg-primary text-sm font-bold text-primary-foreground shadow-md transition-all hover:bg-primary/90 hover:shadow-lg disabled:opacity-50"
        >
          <Receipt className="mr-2 h-5 w-5" />
          Pay & Issue Invoice (F2)
        </Button>
      </div>
    </div>
  )
}
