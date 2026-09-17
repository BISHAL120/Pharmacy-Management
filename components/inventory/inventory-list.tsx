"use client"

import React, { useState, useMemo } from "react"
import { usePharmacy } from "@/lib/store"
import { Medicine } from "@/lib/types"
import { formatBDT } from "@/lib/utils"
import { AddMedicineModal } from "./add-medicine-modal"
import { StockAdjustModal } from "./stock-adjust-modal"
import { BarcodeModal } from "./barcode-modal"
import { BatchExpiryView } from "./batch-expiry-view"
import {
  AlertTriangle,
  Boxes,
  Calendar,
  Clock,
  Filter,
  Layers,
  MapPin,
  Pill,
  Plus,
  QrCode,
  Search,
  SlidersHorizontal,
  Snowflake,
  Sparkles,
  Tag,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

export function InventoryList() {
  const { medicines } = usePharmacy()
  const [activeSubTab, setActiveSubTab] = useState<"catalog" | "fefo">("catalog")
  const [searchQuery, setSearchQuery] = useState("")
  const [dosageFilter, setDosageFilter] = useState("All")

  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [selectedMedForAdjust, setSelectedMedForAdjust] = useState<Medicine | null>(null)
  const [selectedMedForBarcode, setSelectedMedForBarcode] = useState<Medicine | null>(null)

  const filteredMedicines = useMemo(() => {
    return medicines.filter((med) => {
      const q = searchQuery.toLowerCase().trim()
      const matchesSearch =
        !q ||
        med.brandName.toLowerCase().includes(q) ||
        med.genericName.toLowerCase().includes(q) ||
        med.manufacturer.toLowerCase().includes(q) ||
        med.rackShelfLocation.toLowerCase().includes(q)

      const matchesDosage = dosageFilter === "All" || med.dosageForm === dosageFilter
      return matchesSearch && matchesDosage
    })
  }, [medicines, searchQuery, dosageFilter])

  // Total inventory stats
  const totalStockUnits = medicines.reduce((sum, med) => {
    return sum + med.batches.reduce((bSum, b) => bSum + (b.isQuarantined ? 0 : b.quantityUnits), 0)
  }, 0)

  const totalInventoryValuation = medicines.reduce((sum, med) => {
    return (
      sum +
      med.batches.reduce((bSum, b) => bSum + (b.isQuarantined ? 0 : b.quantityUnits * b.tpRate), 0)
    )
  }, 0)

  return (
    <div className="space-y-4">
      {/* 1. TOP HEADER & METRICS BAR */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-foreground">Medicine &amp; Inventory Hub</h2>
            <Badge variant="outline" className="border-primary text-primary text-xs">
              {medicines.length} Products
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">
            DGDA Model Pharmacy inventory with batch-level FEFO control and fractional packaging.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <Button
            onClick={() => setIsAddModalOpen(true)}
            className="h-9 bg-primary text-xs font-bold text-primary-foreground shadow-md hover:bg-primary/90"
          >
            <Plus className="mr-1.5 h-4 w-4" />
            + Add Medicine Master
          </Button>
        </div>
      </div>

      {/* 2. SUB-TABS: CATALOG MASTER VS FEFO EXPIRY */}
      <div className="flex items-center justify-between border-b border-border pb-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveSubTab("catalog")}
            className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
              activeSubTab === "catalog"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            <Boxes className="h-4 w-4" />
            Medicine Master Directory
          </button>

          <button
            onClick={() => setActiveSubTab("fefo")}
            className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
              activeSubTab === "fefo"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            <Clock className="h-4 w-4" />
            FEFO &amp; Expiry Monitor
          </button>
        </div>

        {/* Total Stock Summary Chip */}
        <div className="hidden sm:flex items-center gap-4 text-xs">
          <div>
            <span className="text-muted-foreground">Total Stock: </span>
            <strong className="text-foreground font-mono">{totalStockUnits.toLocaleString()} Pcs</strong>
          </div>
          <div>
            <span className="text-muted-foreground">Asset Value (TP): </span>
            <strong className="text-primary font-mono">{formatBDT(totalInventoryValuation)}</strong>
          </div>
        </div>
      </div>

      {/* 3. CONDITIONAL SUBTAB VIEW */}
      {activeSubTab === "fefo" ? (
        <BatchExpiryView />
      ) : (
        <div className="space-y-3">
          {/* SEARCH & FILTERS */}
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full max-w-sm">
              <Search className="absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search brand, generic, manufacturer, or shelf..."
                className="h-9 rounded-xl pl-8 text-xs"
              />
            </div>

            <div className="flex items-center gap-1 overflow-x-auto text-xs">
              {["All", "Tablet", "Capsule", "Syrup", "Injection", "Inhaler", "Eye Drop", "Cream"].map(
                (d) => (
                  <button
                    key={d}
                    onClick={() => setDosageFilter(d)}
                    className={`rounded-lg px-2.5 py-1 font-medium transition-all ${
                      dosageFilter === d
                        ? "bg-muted text-foreground font-bold border border-primary/40"
                        : "border border-border bg-card text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {d}
                  </button>
                )
              )}
            </div>
          </div>

          {/* MEDICINES MASTER TABLE */}
          <div className="rounded-2xl border border-border bg-card shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-border bg-muted/50 text-[11px] font-semibold text-muted-foreground uppercase">
                  <tr>
                    <th className="px-4 py-3">Medicine Brand &amp; Strength</th>
                    <th className="px-4 py-3">Manufacturer</th>
                    <th className="px-4 py-3">Dosage / DGDA</th>
                    <th className="px-4 py-3">Rack &amp; Shelf</th>
                    <th className="px-4 py-3">Pack Ratio</th>
                    <th className="px-4 py-3 text-right">Strip / Unit Price</th>
                    <th className="px-4 py-3 text-right">Stock Level</th>
                    <th className="px-4 py-3 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredMedicines.map((med) => {
                    const totalUnits = med.batches.reduce(
                      (sum, b) => sum + (b.isQuarantined ? 0 : b.quantityUnits),
                      0
                    )
                    const isLow = totalUnits <= med.minStockAlert

                    return (
                      <tr key={med.id} className="hover:bg-muted/30 transition-colors">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-foreground">{med.brandName}</span>
                            <span className="rounded bg-muted px-1.5 py-0.2 text-[10px] text-muted-foreground">
                              {med.strength}
                            </span>
                          </div>
                          <div className="text-[11px] text-muted-foreground font-medium">
                            {med.genericName}
                          </div>
                        </td>

                        <td className="px-4 py-3 text-muted-foreground">{med.manufacturer}</td>

                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1">
                            <Badge variant="outline" className="text-[10px]">
                              {med.dosageForm}
                            </Badge>
                            {med.dgdaCategory === "Antibiotic" && (
                              <Badge className="bg-blue-600 text-white text-[9px]">Antibiotic</Badge>
                            )}
                            {med.storageCondition.includes("Cold Chain") && (
                              <Badge className="bg-sky-600 text-white text-[9px] flex items-center gap-0.5">
                                <Snowflake className="h-2.5 w-2.5" /> 2-8°C
                              </Badge>
                            )}
                          </div>
                        </td>

                        <td className="px-4 py-3 text-muted-foreground">
                          <span className="flex items-center gap-1 font-mono text-[11px] text-foreground">
                            <MapPin className="h-3 w-3 text-primary" />
                            {med.rackShelfLocation}
                          </span>
                        </td>

                        <td className="px-4 py-3 text-[11px] text-muted-foreground font-mono">
                          1 Box = {med.stripsPerBox} str ({med.unitsPerStrip} pcs)
                        </td>

                        <td className="px-4 py-3 text-right">
                          <div className="font-mono font-bold text-foreground">
                            {formatBDT(med.stripPrice)}
                          </div>
                          <div className="text-[10px] text-muted-foreground">
                            Unit: {formatBDT(med.unitPrice)}
                          </div>
                        </td>

                        <td className="px-4 py-3 text-right">
                          <div
                            className={`font-mono font-bold ${
                              totalUnits === 0
                                ? "text-rose-600"
                                : isLow
                                ? "text-amber-600"
                                : "text-emerald-600 dark:text-emerald-400"
                            }`}
                          >
                            {totalUnits} Units
                          </div>
                          <div className="text-[10px] text-muted-foreground">
                            {Math.floor(totalUnits / med.unitsPerStrip)} Strips
                          </div>
                        </td>

                        <td className="px-4 py-3 text-center">
                          <div className="flex items-center justify-center gap-1">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setSelectedMedForAdjust(med)}
                              title="Adjust Physical Inventory"
                              className="h-7 px-2 text-xs"
                            >
                              <SlidersHorizontal className="mr-1 h-3 w-3" />
                              Count
                            </Button>

                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => setSelectedMedForBarcode(med)}
                              title="Print Barcode Labels"
                              className="h-7 w-7 p-0 text-muted-foreground hover:text-foreground"
                            >
                              <Tag className="h-3.5 w-3.5" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}

                  {filteredMedicines.length === 0 && (
                    <tr>
                      <td colSpan={8} className="py-12 text-center text-muted-foreground">
                        No medicines match your search query.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* MODALS */}
      <AddMedicineModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />

      <StockAdjustModal
        medicine={selectedMedForAdjust}
        isOpen={!!selectedMedForAdjust}
        onClose={() => setSelectedMedForAdjust(null)}
      />

      <BarcodeModal
        medicine={selectedMedForBarcode}
        isOpen={!!selectedMedForBarcode}
        onClose={() => setSelectedMedForBarcode(null)}
      />
    </div>
  )
}
