"use client"

import React, { useState } from "react"
import { Medicine } from "@/lib/types"
import { formatBDT } from "@/lib/utils"
import { Copy, Download, Printer, QrCode, Tag, X } from "lucide-react"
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

interface BarcodeModalProps {
  medicine: Medicine | null
  isOpen: boolean
  onClose: () => void
}

export function BarcodeModal({
  medicine,
  isOpen,
  onClose,
}: BarcodeModalProps) {
  const [labelCopies, setLabelCopies] = useState<string>("8")
  const [includePrice, setIncludePrice] = useState(true)
  const [includeExpiry, setIncludeExpiry] = useState(true)

  if (!medicine) return null

  const copiesCount = Math.max(1, Math.min(24, parseInt(labelCopies) || 8))
  const latestBatch = medicine.batches[0]

  const handlePrintLabels = () => {
    window.print()
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl">
        <DialogHeader className="no-print">
          <DialogTitle className="flex items-center gap-2 text-base font-bold text-foreground">
            <Tag className="h-5 w-5 text-primary" />
            Barcode & Shelf Sticker Label Generator
          </DialogTitle>
          <DialogDescription className="text-xs">
            Generate printable sticker tags for medicine boxes, blister strips, and loose bottles.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-2 space-y-3.5 text-xs">
          {/* OPTIONS BAR (NO-PRINT) */}
          <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-muted/40 p-3">
            <div className="flex items-center gap-3">
              <div className="space-y-1">
                <Label className="text-[11px] font-semibold">Sticker Copies</Label>
                <Input
                  type="number"
                  min={1}
                  max={24}
                  value={labelCopies}
                  onChange={(e) => setLabelCopies(e.target.value)}
                  className="h-8 w-20 font-mono text-xs font-bold"
                />
              </div>

              <div className="flex items-center gap-3 pt-4">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includePrice}
                    onChange={(e) => setIncludePrice(e.target.checked)}
                    className="accent-primary"
                  />
                  <span>Show MRP (৳)</span>
                </label>

                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeExpiry}
                    onChange={(e) => setIncludeExpiry(e.target.checked)}
                    className="accent-primary"
                  />
                  <span>Show Expiry Date</span>
                </label>
              </div>
            </div>

            <Button
              size="sm"
              onClick={handlePrintLabels}
              className="h-8 bg-primary px-3 text-xs font-bold text-primary-foreground hover:bg-primary/90"
            >
              <Printer className="mr-1.5 h-3.5 w-3.5" />
              Print Sticker Sheet
            </Button>
          </div>

          {/* STICKER SHEET PREVIEW */}
          <div className="max-h-[55vh] overflow-y-auto rounded-xl border border-border bg-card p-3 shadow-inner">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {Array.from({ length: copiesCount }).map((_, i) => (
                <div
                  key={i}
                  className="flex flex-col justify-between rounded-lg border border-dashed border-gray-400 bg-white p-2 text-center text-black font-mono text-[10px] shadow-xs"
                >
                  <div>
                    <div className="text-[8px] font-bold tracking-wider text-gray-500 uppercase">
                      MEDIPHARM BD
                    </div>
                    <div className="font-extrabold text-[11px] truncate leading-tight mt-0.5">
                      {medicine.brandName}
                    </div>
                    <div className="text-[9px] text-gray-600 truncate">{medicine.strength}</div>
                  </div>

                  {/* Mock Barcode Graphic */}
                  <div className="my-1.5 flex flex-col items-center">
                    <div className="text-[12px] tracking-widest font-mono select-none">
                      ||||| | || |||| |
                    </div>
                    <span className="text-[8px] tracking-wider text-gray-700 font-mono">
                      {medicine.barcode}
                    </span>
                  </div>

                  <div className="border-t border-gray-300 pt-1 text-[9px] flex items-center justify-between">
                    {includePrice && (
                      <span className="font-bold">
                        MRP: ৳{medicine.stripPrice.toFixed(0)}/str
                      </span>
                    )}
                    {includeExpiry && (
                      <span className="text-[8px] text-gray-600">
                        {latestBatch ? latestBatch.expiryDate.slice(2) : "27/12"}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
