"use client"

import React, { useState, useMemo } from "react"
import { usePharmacy } from "@/lib/store"
import { Medicine, DosageForm, PackagingUnit } from "@/lib/types"
import { formatBDT } from "@/lib/utils"
import {
  AlertCircle,
  Check,
  ChevronRight,
  Filter,
  Layers,
  MapPin,
  Pill,
  Plus,
  Search,
  Snowflake,
  Sparkles,
  Zap,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

interface ProductCatalogProps {
  onSelectBatch?: (medicine: Medicine) => void
  onOpenDosageModal?: (medicine: Medicine) => void
}

export function ProductCatalog({ onSelectBatch }: ProductCatalogProps) {
  const { medicines, addToCart } = usePharmacy()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedDosageForm, setSelectedDosageForm] = useState<string>("All")
  const [selectedManufacturer, setSelectedManufacturer] = useState<string>("All")
  const [onlyColdChain, setOnlyColdChain] = useState(false)
  const [onlyInStock, setOnlyInStock] = useState(false)

  // Unique manufacturers
  const manufacturers = useMemo(() => {
    const set = new Set(medicines.map((m) => m.manufacturer))
    return ["All", ...Array.from(set)]
  }, [medicines])

  // Filtered medicines
  const filteredMedicines = useMemo(() => {
    return medicines.filter((med) => {
      const q = searchQuery.toLowerCase().trim()
      const matchesSearch =
        !q ||
        med.brandName.toLowerCase().includes(q) ||
        med.genericName.toLowerCase().includes(q) ||
        med.manufacturer.toLowerCase().includes(q) ||
        med.strength.toLowerCase().includes(q) ||
        med.barcode.includes(q) ||
        med.rackShelfLocation.toLowerCase().includes(q)

      const matchesDosage =
        selectedDosageForm === "All" || med.dosageForm === selectedDosageForm

      const matchesMfg =
        selectedManufacturer === "All" || med.manufacturer === selectedManufacturer

      const matchesCold =
        !onlyColdChain || med.storageCondition.includes("Cold Chain")

      const totalStock = med.batches.reduce(
        (sum, b) => sum + (b.isQuarantined ? 0 : b.quantityUnits),
        0
      )
      const matchesStock = !onlyInStock || totalStock > 0

      return matchesSearch && matchesDosage && matchesMfg && matchesCold && matchesStock
    })
  }, [
    medicines,
    searchQuery,
    selectedDosageForm,
    selectedManufacturer,
    onlyColdChain,
    onlyInStock,
  ])

  // Dosage filter chips
  const dosageCategories = [
    { label: "All Items", value: "All" },
    { label: "Tablets", value: "Tablet" },
    { label: "Capsules", value: "Capsule" },
    { label: "Syrups", value: "Syrup" },
    { label: "Injections", value: "Injection" },
    { label: "Inhalers", value: "Inhaler" },
    { label: "Eye/Ear Drops", value: "Eye Drop" },
    { label: "Ointments", value: "Cream" },
  ]

  return (
    <div className="flex h-full flex-col gap-3">
      {/* SEARCH BAR & QUICK FILTERS */}
      <div className="space-y-2">
        <div className="relative">
          <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by Brand Name, Generic (e.g. Paracetamol), Barcode, Rack location... (Press F1)"
            className="h-11 rounded-xl bg-card pl-9 pr-24 text-sm shadow-xs focus-visible:ring-primary"
            autoFocus
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-xs text-muted-foreground hover:text-foreground"
            >
              Clear
            </button>
          )}
        </div>

        {/* Dosage category pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
          {dosageCategories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedDosageForm(cat.value)}
              className={`shrink-0 rounded-lg px-3 py-1.5 font-medium transition-all ${
                selectedDosageForm === cat.value
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "border border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {cat.label}
            </button>
          ))}

          <button
            onClick={() => setOnlyColdChain(!onlyColdChain)}
            className={`flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1.5 font-medium transition-all ${
              onlyColdChain
                ? "bg-sky-600 text-white shadow-xs"
                : "border border-border bg-card text-muted-foreground hover:border-sky-500 hover:text-sky-600"
            }`}
          >
            <Snowflake className="h-3.5 w-3.5" />
            <span>Cold Chain (2-8°C)</span>
          </button>
        </div>
      </div>

      {/* RESULTS COUNT & ACTIVE FILTER SUMMARY */}
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>
          Showing <strong className="text-foreground">{filteredMedicines.length}</strong>{" "}
          Bangladeshi medicines
        </span>
        {selectedDosageForm !== "All" && (
          <Badge variant="secondary" className="text-[10px]">
            Filter: {selectedDosageForm}
          </Badge>
        )}
      </div>

      {/* MEDICINE CATALOG GRID */}
      <div className="grid flex-1 grid-cols-1 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-2 xl:grid-cols-3">
        {filteredMedicines.map((med) => {
          const totalStockUnits = med.batches.reduce(
            (sum, b) => sum + (b.isQuarantined ? 0 : b.quantityUnits),
            0
          )
          const isLowStock = totalStockUnits <= med.minStockAlert && totalStockUnits > 0
          const isOutOfStock = totalStockUnits <= 0

          // FEFO batch info
          const validBatches = med.batches.filter((b) => !b.isQuarantined && b.quantityUnits > 0)
          const nearestBatch = validBatches.sort(
            (a, b) => new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime()
          )[0]

          return (
            <Card
              key={med.id}
              className={`group flex flex-col justify-between border transition-all hover:border-primary/50 hover:shadow-md ${
                isOutOfStock ? "opacity-60 bg-muted/30" : "bg-card"
              }`}
            >
              <CardContent className="p-3.5">
                {/* Top Row: Brand Name & DGDA Badge */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-bold text-foreground group-hover:text-primary">
                        {med.brandName}
                      </h3>
                      <span className="rounded bg-muted px-1.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                        {med.strength}
                      </span>
                    </div>
                    <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground font-medium">
                      {med.genericName}
                    </p>
                  </div>

                  {/* DGDA Category Tag */}
                  {med.dgdaCategory === "Antibiotic" ? (
                    <Badge className="shrink-0 bg-blue-600 text-white text-[10px]">
                      Antibiotic
                    </Badge>
                  ) : med.storageCondition.includes("Cold Chain") ? (
                    <Badge className="shrink-0 bg-sky-600 text-white text-[10px] flex items-center gap-0.5">
                      <Snowflake className="h-2.5 w-2.5" /> 2-8°C
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="shrink-0 text-[10px]">
                      {med.dosageForm}
                    </Badge>
                  )}
                </div>

                {/* Manufacturer & Shelf Location */}
                <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground">
                  <span className="line-clamp-1">{med.manufacturer}</span>
                  <span className="flex items-center gap-1 font-mono text-[10px] text-foreground">
                    <MapPin className="h-3 w-3 text-primary" />
                    {med.rackShelfLocation}
                  </span>
                </div>

                {/* Stock & Batch FEFO Info */}
                <div className="mt-2.5 flex items-center justify-between rounded-lg bg-muted/60 p-2 text-xs">
                  <div>
                    <span className="text-[10px] text-muted-foreground block leading-tight">
                      Available Stock
                    </span>
                    <span
                      className={`font-semibold ${
                        isOutOfStock
                          ? "text-rose-600"
                          : isLowStock
                          ? "text-amber-600"
                          : "text-emerald-600 dark:text-emerald-400"
                      }`}
                    >
                      {isOutOfStock
                        ? "Out of Stock"
                        : `${totalStockUnits} Pcs (${Math.floor(
                            totalStockUnits / med.unitsPerStrip
                          )} Strips)`}
                    </span>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] text-muted-foreground block leading-tight">
                      FEFO Exp
                    </span>
                    <span className="font-mono text-[11px] font-medium text-foreground">
                      {nearestBatch ? nearestBatch.expiryDate : "N/A"}
                    </span>
                  </div>
                </div>

                {/* Price Breakdown */}
                <div className="mt-2.5 flex items-baseline justify-between border-t border-border pt-2">
                  <div>
                    <div className="text-sm font-bold text-foreground">
                      {formatBDT(med.stripPrice)}{" "}
                      <span className="text-[10px] font-normal text-muted-foreground">
                        / strip ({med.unitsPerStrip} pcs)
                      </span>
                    </div>
                    <div className="text-[10px] text-muted-foreground">
                      Pcs: {formatBDT(med.unitPrice)} • Box: {formatBDT(med.boxPrice)}
                    </div>
                  </div>

                  {/* QUICK ADD BUTTONS */}
                  <div className="flex items-center gap-1">
                    {/* Add as 1 Strip */}
                    <Button
                      size="sm"
                      disabled={isOutOfStock}
                      onClick={() => addToCart(med, "strip", 1)}
                      className="h-8 rounded-lg bg-primary px-2.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90"
                    >
                      <Plus className="mr-1 h-3.5 w-3.5" />
                      +1 Strip
                    </Button>

                    {/* Add as 1 Loose Pcs */}
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={isOutOfStock}
                      onClick={() => addToCart(med, "pcs", 1)}
                      title="Add 1 Single Unit/Tablet"
                      className="h-8 w-8 p-0 text-xs"
                    >
                      Pcs
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}

        {filteredMedicines.length === 0 && (
          <div className="col-span-full flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center">
            <Pill className="h-10 w-10 text-muted-foreground" />
            <h4 className="mt-3 text-sm font-semibold text-foreground">No Medicines Found</h4>
            <p className="mt-1 text-xs text-muted-foreground">
              Try searching with generic name or clear filters.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
