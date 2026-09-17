"use client"

import React, { useState } from "react"
import { usePharmacy } from "@/lib/store"
import { DosageForm, DGDACategory, StorageCondition, Medicine } from "@/lib/types"
import { Layers, Pill, Plus, Sparkles, X } from "lucide-react"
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

interface AddMedicineModalProps {
  isOpen: boolean
  onClose: () => void
}

export function AddMedicineModal({ isOpen, onClose }: AddMedicineModalProps) {
  const { addMedicine } = usePharmacy()

  // Form State
  const [brandName, setBrandName] = useState("")
  const [genericName, setGenericName] = useState("")
  const [manufacturer, setManufacturer] = useState("Square Pharmaceuticals PLC")
  const [dosageForm, setDosageForm] = useState<DosageForm>("Tablet")
  const [strength, setStrength] = useState("")
  const [category, setCategory] = useState("Analgesic & Antipyretic")
  const [storageCondition, setStorageCondition] = useState<StorageCondition>(
    "Room Temperature (15°C - 25°C)"
  )
  const [dgdaCategory, setDgdaCategory] = useState<DGDACategory>("OTC")
  const [rackShelfLocation, setRackShelfLocation] = useState("Shelf A-01")
  const [stripsPerBox, setStripsPerBox] = useState("10")
  const [unitsPerStrip, setUnitsPerStrip] = useState("10")
  const [stripPrice, setStripPrice] = useState("30")
  const [tpPrice, setTpPrice] = useState("2.4")
  const [minStockAlert, setMinStockAlert] = useState("50")

  // Initial Batch
  const [batchNumber, setBatchNumber] = useState("")
  const [expiryDate, setExpiryDate] = useState("")
  const [initialQtyUnits, setInitialQtyUnits] = useState("100")

  // Auto-calculated pricing
  const stripsPerBoxNum = Number(stripsPerBox) || 1
  const unitsPerStripNum = Number(unitsPerStrip) || 1
  const stripPriceNum = Number(stripPrice) || 0
  const unitPrice = unitsPerStripNum > 0 ? stripPriceNum / unitsPerStripNum : 0
  const boxPrice = stripPriceNum * stripsPerBoxNum

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!brandName || !genericName) return

    const now = new Date().toISOString().split("T")[0]
    const batchNum = batchNumber.trim() || `BT-${Date.now().toString().slice(-6)}`
    const expDate = expiryDate || "2027-12-31"

    const newMed: Omit<Medicine, "id"> = {
      brandName: brandName.trim(),
      genericName: genericName.trim(),
      manufacturer: manufacturer.trim(),
      dosageForm,
      strength: strength.trim() || "500mg",
      category: category.trim(),
      storageCondition,
      dgdaCategory,
      rackShelfLocation: rackShelfLocation.trim(),
      barcode: `894${Math.floor(100000000 + Math.random() * 900000000)}`,
      stripsPerBox: stripsPerBoxNum,
      unitsPerStrip: unitsPerStripNum,
      boxPrice,
      stripPrice: stripPriceNum,
      unitPrice,
      tpPrice: Number(tpPrice) || 0,
      vatPercent: 0,
      minStockAlert: Number(minStockAlert) || 50,
      batches: [
        {
          batchNumber: batchNum,
          mfgDate: now,
          expiryDate: expDate,
          quantityUnits: Number(initialQtyUnits) || 0,
          tpRate: Number(tpPrice) || 0,
          mrpRate: unitPrice,
        },
      ],
    }

    addMedicine(newMed)
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-base font-bold text-foreground">
            <Pill className="h-5 w-5 text-primary" />
            Add New Medicine Master & Packaging
          </DialogTitle>
          <DialogDescription className="text-xs">
            Register allopathic product compliant with DGDA packaging and batch standards.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="mt-2 space-y-3 text-xs max-h-[70vh] overflow-y-auto pr-1">
          {/* 1. PRODUCT IDENTIFIERS */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label className="text-xs font-semibold">Brand Name *</Label>
              <Input
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                placeholder="e.g. Napa Extra / Seclo 20"
                required
                className="h-8 text-xs"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs font-semibold">Generic Name (Active Ingredient) *</Label>
              <Input
                value={genericName}
                onChange={(e) => setGenericName(e.target.value)}
                placeholder="e.g. Paracetamol + Caffeine"
                required
                className="h-8 text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-1">
              <Label className="text-xs font-semibold">Manufacturer *</Label>
              <Input
                value={manufacturer}
                onChange={(e) => setManufacturer(e.target.value)}
                placeholder="Square Pharmaceuticals PLC"
                className="h-8 text-xs"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs font-semibold">Dosage Form</Label>
              <Input
                value={dosageForm}
                onChange={(e) => setDosageForm(e.target.value as DosageForm)}
                placeholder="Tablet / Capsule / Syrup"
                className="h-8 text-xs"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs font-semibold">Strength</Label>
              <Input
                value={strength}
                onChange={(e) => setStrength(e.target.value)}
                placeholder="500mg / 20mg / 100ml"
                className="h-8 text-xs"
              />
            </div>
          </div>

          {/* 2. DGDA CATEGORY & STORAGE */}
          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-1">
              <Label className="text-xs font-semibold">DGDA Category</Label>
              <Input
                value={dgdaCategory}
                onChange={(e) => setDgdaCategory(e.target.value as DGDACategory)}
                placeholder="OTC / Prescription / Antibiotic"
                className="h-8 text-xs"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs font-semibold">Storage Condition</Label>
              <Input
                value={storageCondition}
                onChange={(e) => setStorageCondition(e.target.value as StorageCondition)}
                placeholder="Room Temperature / Cold Chain (2-8°C)"
                className="h-8 text-xs"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs font-semibold">Rack / Shelf Location</Label>
              <Input
                value={rackShelfLocation}
                onChange={(e) => setRackShelfLocation(e.target.value)}
                placeholder="e.g. Shelf A-03 / Fridge-1"
                className="h-8 text-xs"
              />
            </div>
          </div>

          {/* 3. PACKAGING MATH & PRICING */}
          <div className="rounded-xl border border-border bg-muted/30 p-3 space-y-2.5">
            <div className="font-bold text-foreground flex items-center justify-between">
              <span>Packaging Conversion & MRP (খুচরা মূল্য)</span>
              <span className="text-[10px] text-muted-foreground font-normal">
                Auto scales Box ⇄ Strip ⇄ Unit
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2">
              <div className="space-y-1">
                <Label className="text-[11px]">Strips per Box</Label>
                <Input
                  type="number"
                  value={stripsPerBox}
                  onChange={(e) => setStripsPerBox(e.target.value)}
                  className="h-8 text-xs font-mono"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-[11px]">Units per Strip</Label>
                <Input
                  type="number"
                  value={unitsPerStrip}
                  onChange={(e) => setUnitsPerStrip(e.target.value)}
                  className="h-8 text-xs font-mono"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-[11px]">Strip Price (৳)</Label>
                <Input
                  type="number"
                  value={stripPrice}
                  onChange={(e) => setStripPrice(e.target.value)}
                  className="h-8 text-xs font-mono font-bold"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-[11px]">Unit Cost TP (৳)</Label>
                <Input
                  type="number"
                  value={tpPrice}
                  onChange={(e) => setTpPrice(e.target.value)}
                  className="h-8 text-xs font-mono"
                />
              </div>
            </div>

            <div className="flex items-center justify-between rounded-lg bg-card p-2 text-[11px] border border-border">
              <span>
                Calculated Unit Price:{" "}
                <strong className="text-primary font-mono font-bold">
                  ৳ {unitPrice.toFixed(2)} / pc
                </strong>
              </span>
              <span>
                Box MRP (1 Box):{" "}
                <strong className="text-foreground font-mono font-bold">
                  ৳ {boxPrice.toFixed(2)}
                </strong>
              </span>
            </div>
          </div>

          {/* 4. INITIAL BATCH ENTRY */}
          <div className="rounded-xl border border-border bg-card p-3 space-y-2">
            <div className="font-bold text-foreground">Initial Stock Batch Entry (FEFO)</div>
            <div className="grid grid-cols-3 gap-2">
              <div className="space-y-1">
                <Label className="text-[11px]">Batch Number *</Label>
                <Input
                  value={batchNumber}
                  onChange={(e) => setBatchNumber(e.target.value)}
                  placeholder="e.g. SQ-NE2609"
                  className="h-8 text-xs font-mono"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-[11px]">Expiry Date *</Label>
                <Input
                  type="date"
                  value={expiryDate}
                  onChange={(e) => setExpiryDate(e.target.value)}
                  className="h-8 text-xs font-mono"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-[11px]">Quantity (Total Units)</Label>
                <Input
                  type="number"
                  value={initialQtyUnits}
                  onChange={(e) => setInitialQtyUnits(e.target.value)}
                  className="h-8 text-xs font-mono font-bold"
                />
              </div>
            </div>
          </div>

          {/* ACTIONS */}
          <div className="flex items-center justify-end gap-2 pt-2 border-t border-border">
            <Button type="button" variant="outline" size="sm" onClick={onClose} className="h-8 text-xs">
              Cancel
            </Button>
            <Button
              type="submit"
              size="sm"
              className="h-8 bg-primary text-xs font-bold text-primary-foreground hover:bg-primary/90"
            >
              Save Medicine Master
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
