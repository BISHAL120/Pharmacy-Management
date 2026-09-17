"use client"

import React, { useState } from "react"
import { usePharmacy } from "@/lib/store"
import { Medicine } from "@/lib/types"
import { AlertCircle, ArrowDown, ArrowUp, RefreshCw, SlidersHorizontal, X } from "lucide-react"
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface StockAdjustModalProps {
  medicine: Medicine | null
  isOpen: boolean
  onClose: () => void
}

export function StockAdjustModal({
  medicine,
  isOpen,
  onClose,
}: StockAdjustModalProps) {
  const { adjustMedicineStock } = usePharmacy()

  const [selectedBatchNumber, setSelectedBatchNumber] = useState<string>("")
  const [adjustmentType, setAdjustmentType] = useState<"increase" | "decrease">("increase")
  const [unitsDelta, setUnitsDelta] = useState<string>("10")
  const [reasonCode, setReasonCode] = useState<string>("Physical Audit Reconciliation")
  const [customNote, setCustomNote] = useState<string>("")

  // Set default batch when modal opens
  React.useEffect(() => {
    if (medicine && medicine.batches.length > 0) {
      setSelectedBatchNumber(medicine.batches[0].batchNumber)
    }
  }, [medicine])

  if (!medicine) return null

  const targetBatch = medicine.batches.find((b) => b.batchNumber === selectedBatchNumber)
  const currentUnits = targetBatch?.quantityUnits || 0
  const deltaNum = Number(unitsDelta) || 0
  const resultingUnits =
    adjustmentType === "increase"
      ? currentUnits + deltaNum
      : Math.max(0, currentUnits - deltaNum)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedBatchNumber || deltaNum <= 0) return

    const finalDelta = adjustmentType === "increase" ? deltaNum : -deltaNum
    const fullReason = customNote ? `${reasonCode} (${customNote})` : reasonCode

    adjustMedicineStock(medicine.id, selectedBatchNumber, finalDelta, fullReason)
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-base font-bold text-foreground">
            <SlidersHorizontal className="h-5 w-5 text-primary" />
            Physical Stock Count Adjustment
          </DialogTitle>
          <DialogDescription className="text-xs">
            Reconcile physical shelf count with software inventory (audit logged).
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="mt-2 space-y-3.5 text-xs">
          <div className="rounded-xl border border-border bg-muted/40 p-2.5">
            <div className="font-bold text-foreground">{medicine.brandName}</div>
            <div className="text-[11px] text-muted-foreground">
              {medicine.strength} • {medicine.genericName}
            </div>
          </div>

          {/* BATCH SELECTOR */}
          <div className="space-y-1">
            <Label className="text-xs font-semibold">Target Batch Number</Label>
            <div className="flex flex-wrap gap-1.5">
              {medicine.batches.map((b) => (
                <button
                  key={b.batchNumber}
                  type="button"
                  onClick={() => setSelectedBatchNumber(b.batchNumber)}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-mono transition-all ${
                    selectedBatchNumber === b.batchNumber
                      ? "border-primary bg-primary/10 text-primary font-bold ring-1 ring-primary"
                      : "border-border bg-card text-muted-foreground hover:text-foreground"
                  }`}
                >
                  #{b.batchNumber} ({b.quantityUnits}u)
                </button>
              ))}
            </div>
          </div>

          {/* DIRECTION */}
          <div className="space-y-1">
            <Label className="text-xs font-semibold">Adjustment Direction</Label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setAdjustmentType("increase")}
                className={`flex items-center justify-center gap-1.5 rounded-xl border p-2 text-xs font-bold transition-all ${
                  adjustmentType === "increase"
                    ? "border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 ring-1 ring-emerald-500"
                    : "border-border bg-card text-muted-foreground"
                }`}
              >
                <ArrowUp className="h-4 w-4 text-emerald-600" />
                Increase (+ Count)
              </button>

              <button
                type="button"
                onClick={() => setAdjustmentType("decrease")}
                className={`flex items-center justify-center gap-1.5 rounded-xl border p-2 text-xs font-bold transition-all ${
                  adjustmentType === "decrease"
                    ? "border-rose-500 bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300 ring-1 ring-rose-500"
                    : "border-border bg-card text-muted-foreground"
                }`}
              >
                <ArrowDown className="h-4 w-4 text-rose-600" />
                Decrease (- Loss/Damage)
              </button>
            </div>
          </div>

          {/* DELTA QUANTITY & RESULT PREVIEW */}
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <Label className="text-xs font-semibold">Units to Adjust</Label>
              <Input
                type="number"
                min={1}
                value={unitsDelta}
                onChange={(e) => setUnitsDelta(e.target.value)}
                className="h-9 font-mono text-sm font-bold"
                required
              />
            </div>

            <div className="space-y-1 rounded-xl bg-muted/60 p-2 text-right">
              <span className="text-[10px] text-muted-foreground block">New In-Stock Total</span>
              <span className="font-mono text-sm font-extrabold text-foreground">
                {currentUnits} &rarr;{" "}
                <span className="text-primary font-bold">{resultingUnits} Units</span>
              </span>
            </div>
          </div>

          {/* REASON */}
          <div className="space-y-1">
            <Label className="text-xs font-semibold">Reason for Stock Adjustment</Label>
            <div className="space-y-1">
              {[
                "Physical Audit Reconciliation",
                "Damaged / Broken Bottle or Blister",
                "Expired Stock Removal",
                "Supplier Sample / Return",
                "Inventory Counting Error",
              ].map((r) => (
                <label
                  key={r}
                  className="flex cursor-pointer items-center gap-2 rounded-lg border border-border p-1.5 text-[11px] hover:bg-muted/40"
                >
                  <input
                    type="radio"
                    name="reason"
                    checked={reasonCode === r}
                    onChange={() => setReasonCode(r)}
                    className="accent-primary"
                  />
                  <span>{r}</span>
                </label>
              ))}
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
              Apply Adjustment
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
