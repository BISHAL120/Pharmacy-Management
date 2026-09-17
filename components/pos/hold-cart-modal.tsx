"use client"

import React, { useState } from "react"
import { usePharmacy } from "@/lib/store"
import { formatBDT, formatDateTime } from "@/lib/utils"
import { Clock, PauseCircle, Play, Trash2, User, X } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface HoldCartModalProps {
  isOpen: boolean
  onClose: () => void
}

export function HoldCartModal({ isOpen, onClose }: HoldCartModalProps) {
  const { parkedCarts, recallParkedCart, deleteParkedCart } = usePharmacy()

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-base font-bold">
            <PauseCircle className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            Parked / Held Bills ({parkedCarts.length})
          </DialogTitle>
          <DialogDescription className="text-xs">
            Resume pending customer carts without losing entered items or quantities.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-2 space-y-2.5 text-xs">
          {parkedCarts.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-10 text-center text-muted-foreground">
              <PauseCircle className="h-8 w-8 text-muted-foreground/60" />
              <p className="mt-2 font-medium">No parked bills at the moment</p>
              <p className="text-[11px]">Use &quot;Hold Cart (F3)&quot; on the POS screen to pause a sale.</p>
            </div>
          ) : (
            <div className="max-h-80 space-y-2 overflow-y-auto pr-1">
              {parkedCarts.map((parked) => {
                const totalAmount = parked.items.reduce((acc, it) => acc + it.totalPrice, 0)

                return (
                  <div
                    key={parked.id}
                    className="flex items-center justify-between rounded-xl border border-border bg-card p-3 shadow-xs hover:border-primary/40"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-foreground text-sm">
                          {parked.label}
                        </span>
                        <Badge variant="secondary" className="text-[10px]">
                          {parked.items.length} Medicines
                        </Badge>
                      </div>

                      <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        <span>{formatDateTime(parked.createdAt)}</span>
                      </div>

                      {/* Items Preview */}
                      <div className="line-clamp-1 text-[11px] text-muted-foreground">
                        {parked.items
                          .map((it) => `${it.medicine.brandName} (${it.quantity} ${it.unitType})`)
                          .join(", ")}
                      </div>

                      <div className="font-bold text-foreground">
                        Total Value: <span className="text-primary">{formatBDT(totalAmount)}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <Button
                        size="sm"
                        onClick={() => {
                          recallParkedCart(parked.id)
                          onClose()
                        }}
                        className="h-8 bg-primary px-3 text-xs font-semibold text-primary-foreground hover:bg-primary/90"
                      >
                        <Play className="mr-1 h-3.5 w-3.5 fill-current" />
                        Resume
                      </Button>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteParkedCart(parked.id)}
                        className="h-8 w-8 p-0 text-rose-600 hover:bg-rose-50 hover:text-rose-700 dark:hover:bg-rose-950/30"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
