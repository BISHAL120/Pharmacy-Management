"use client"

import React from "react"
import { CartItem } from "@/lib/types"
import { getExpiryStatus, formatBDT } from "@/lib/utils"
import { Check, Clock, Layers, ShieldAlert, Sparkles, X } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface BatchModalProps {
  item: CartItem | null
  isOpen: boolean
  onClose: () => void
  onSelectBatch: (cartItemId: string, batchNumber: string) => void
}

export function BatchModal({
  item,
  isOpen,
  onClose,
  onSelectBatch,
}: BatchModalProps) {
  if (!item) return null

  const medicine = item.medicine
  // Sort batches by FEFO (First Expired, First Out)
  const sortedBatches = [...medicine.batches].sort(
    (a, b) => new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime()
  )

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="flex items-center gap-2 text-base font-bold">
                <Layers className="h-5 w-5 text-primary" />
                Select Batch (FEFO Compliant)
              </DialogTitle>
              <DialogDescription className="mt-1 text-xs">
                {medicine.brandName} ({medicine.strength}) • {medicine.genericName}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="mt-2 space-y-2 text-xs">
          <div className="rounded-lg bg-primary/10 p-2.5 text-primary">
            <div className="flex items-center gap-1.5 font-semibold">
              <Sparkles className="h-4 w-4" />
              DGDA FEFO Recommendation
            </div>
            <p className="mt-0.5 text-[11px] text-primary/90 leading-normal">
              Always dispense the batch with the earliest valid expiry date first to minimize
              pharmacy waste.
            </p>
          </div>

          <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
            {sortedBatches.map((batch, index) => {
              const expiryInfo = getExpiryStatus(batch.expiryDate)
              const isSelected = item.selectedBatchNumber === batch.batchNumber
              const isFefoRecommended = index === 0 && !batch.isQuarantined && batch.quantityUnits > 0

              return (
                <div
                  key={batch.batchNumber}
                  className={`flex items-center justify-between rounded-xl border p-3 transition-all ${
                    isSelected
                      ? "border-primary bg-primary/5 ring-1 ring-primary"
                      : "border-border bg-card hover:border-primary/40"
                  } ${batch.isQuarantined ? "opacity-50 bg-rose-50/20" : ""}`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-bold text-foreground">
                        #{batch.batchNumber}
                      </span>
                      {isFefoRecommended && (
                        <Badge className="bg-emerald-600 text-[10px] text-white">
                          FEFO Pick
                        </Badge>
                      )}
                      {isSelected && (
                        <Badge variant="outline" className="border-primary text-primary text-[10px]">
                          Selected
                        </Badge>
                      )}
                      {batch.isQuarantined && (
                        <Badge variant="destructive" className="text-[10px]">
                          Quarantined
                        </Badge>
                      )}
                    </div>

                    <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
                      <span>
                        Mfg: <strong className="text-foreground">{batch.mfgDate}</strong>
                      </span>
                      <span>•</span>
                      <span>
                        Exp: <strong className="text-foreground">{batch.expiryDate}</strong>
                      </span>
                      <span
                        className="font-medium"
                        style={{ color: expiryInfo.colorVar }}
                      >
                        ({expiryInfo.badgeText})
                      </span>
                    </div>

                    <div className="text-[11px] text-muted-foreground">
                      Available:{" "}
                      <strong className="text-foreground">
                        {batch.quantityUnits} Units
                      </strong>{" "}
                      • Trade Price: {formatBDT(batch.tpRate)}
                    </div>
                  </div>

                  <Button
                    size="sm"
                    disabled={batch.isQuarantined || batch.quantityUnits <= 0}
                    onClick={() => {
                      onSelectBatch(item.cartItemId, batch.batchNumber)
                      onClose()
                    }}
                    variant={isSelected ? "default" : "outline"}
                    className="h-8 text-xs font-medium"
                  >
                    {isSelected ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      "Select"
                    )}
                  </Button>
                </div>
              )
            })}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
