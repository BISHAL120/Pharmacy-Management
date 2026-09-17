"use client"

import React, { useState } from "react"
import { CartItem } from "@/lib/types"
import { Bookmark, Clock, FileText, Plus, Sparkles, Stethoscope } from "lucide-react"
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

interface DosageModalProps {
  item: CartItem | null
  isOpen: boolean
  onClose: () => void
  onSaveDosage: (cartItemId: string, instruction: string, days?: number) => void
}

export function DosageModal({
  item,
  isOpen,
  onClose,
  onSaveDosage,
}: DosageModalProps) {
  if (!item) return null

  const [customText, setCustomText] = useState(item.dosageInstruction || "")
  const [durationDays, setDurationDays] = useState(item.dosageDays || 7)

  // Authentic Bangladeshi dosage frequency presets
  const presets = [
    { label: "১+০+১ (খাওয়ার পর)", sub: "Morning & Night after meal", bng: "১+০+১ (খাওয়ার পর)" },
    { label: "১+১+১ (খাওয়ার আগে)", sub: "3 times daily before meal", bng: "১+১+১ (খাওয়ার আগে)" },
    { label: "১+০+০ (সকালে খালি পেটে)", sub: "Morning empty stomach (Gastric/PPI)", bng: "১+০+০ (সকালে খালি পেটে)" },
    { label: "০+০+১ (রাতে শোয়ার আগে)", sub: "Night bedtime only (Antihistamine)", bng: "০+০+১ (রাতে শোয়ার আগে)" },
    { label: "১+১+১ (খাওয়ার পর)", sub: "3 times daily after meal (Antibiotic)", bng: "১+১+১ (খাওয়ার পর)" },
    { label: "প্রয়োজনে ১টি (জ্বর/ব্যথা আসলে)", sub: "1 Tablet as needed (SOS/Pain)", bng: "প্রয়োজনে ১টি (জ্বর/ব্যথা আসলে)" },
    { label: "২ চামচ করে দিনে ৩ বার", sub: "2 Tsp 3 times daily (Syrup/Suspension)", bng: "২ চামচ করে দিনে ৩ বার" },
    { label: "১ ড্রপ করে দিনে ২ বার", sub: "1 Drop 2 times daily (Eye/Ear)", bng: "১ ড্রপ করে দিনে ২ বার" },
  ]

  const handleApplyPreset = (bng: string) => {
    setCustomText(bng)
  }

  const handleSave = () => {
    onSaveDosage(item.cartItemId, customText, durationDays)
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-base font-bold">
            <FileText className="h-5 w-5 text-primary" />
            Bengali Dosage Prescription Instruction
          </DialogTitle>
          <DialogDescription className="text-xs">
            Generate patient-friendly instructions printed directly onto the invoice receipt.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-2 space-y-3.5 text-xs">
          <div className="rounded-lg border border-border bg-muted/40 p-2.5">
            <span className="font-semibold text-foreground">{item.medicine.brandName}</span>{" "}
            <span className="text-muted-foreground">
              ({item.medicine.strength} • {item.medicine.dosageForm})
            </span>
          </div>

          {/* PRESETS GRID */}
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold text-foreground">
              Quick Selection Presets (বাংলা নির্দেশিকা):
            </Label>
            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 max-h-48 overflow-y-auto pr-1">
              {presets.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => handleApplyPreset(preset.bng)}
                  className={`rounded-lg border p-2 text-left transition-all ${
                    customText === preset.bng
                      ? "border-primary bg-primary/10 text-primary ring-1 ring-primary"
                      : "border-border bg-card text-foreground hover:border-primary/50"
                  }`}
                >
                  <div className="font-semibold text-xs leading-tight">{preset.label}</div>
                  <div className="text-[10px] text-muted-foreground line-clamp-1">{preset.sub}</div>
                </button>
              ))}
            </div>
          </div>

          {/* CUSTOM INSTRUCTION INPUT */}
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold text-foreground">
              Instruction Text (বাংলা অথবা English):
            </Label>
            <Input
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              placeholder="e.g. ১+০+১ খাওয়ার পর ৫ দিন"
              className="h-9 rounded-lg text-xs"
            />
          </div>

          {/* DURATION DAYS */}
          <div className="flex items-center justify-between rounded-lg border border-border bg-card p-2.5">
            <div>
              <span className="font-semibold text-foreground block">Course Duration (Days)</span>
              <span className="text-[10px] text-muted-foreground">Standard duration calculation</span>
            </div>
            <div className="flex items-center gap-1.5">
              {[3, 5, 7, 14, 30].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDurationDays(d)}
                  className={`rounded-md px-2 py-1 text-xs font-medium ${
                    durationDays === d
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {d}d
                </button>
              ))}
            </div>
          </div>

          {/* ACTIONS */}
          <div className="flex items-center justify-end gap-2 pt-2">
            <Button variant="outline" size="sm" onClick={onClose} className="h-8 text-xs">
              Cancel
            </Button>
            <Button
              size="sm"
              onClick={handleSave}
              className="h-8 bg-primary text-xs font-semibold text-primary-foreground hover:bg-primary/90"
            >
              Save Dosage
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
