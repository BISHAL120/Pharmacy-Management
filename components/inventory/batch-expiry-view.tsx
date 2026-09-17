"use client"

import React, { useState, useMemo } from "react"
import { usePharmacy } from "@/lib/store"
import { formatBDT, formatDate, getExpiryStatus } from "@/lib/utils"
import {
  AlertTriangle,
  Archive,
  Calendar,
  CheckCircle2,
  Clock,
  Filter,
  Layers,
  MapPin,
  Search,
  ShieldAlert,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

interface FlatBatchRecord {
  medicineId: string
  brandName: string
  genericName: string
  manufacturer: string
  rackShelfLocation: string
  batchNumber: string
  mfgDate: string
  expiryDate: string
  quantityUnits: number
  tpRate: number
  mrpRate: number
  isQuarantined?: boolean
}

export function BatchExpiryView() {
  const { medicines, quarantineBatch } = usePharmacy()
  const [filterStatus, setFilterStatus] = useState<"all" | "critical" | "warning" | "expired" | "valid">("all")
  const [searchQuery, setSearchQuery] = useState("")

  // Flatten all batches
  const allBatches = useMemo(() => {
    const list: FlatBatchRecord[] = []
    medicines.forEach((med) => {
      med.batches.forEach((batch) => {
        list.push({
          medicineId: med.id,
          brandName: med.brandName,
          genericName: med.genericName,
          manufacturer: med.manufacturer,
          rackShelfLocation: med.rackShelfLocation,
          ...batch,
        })
      })
    })
    // Sort FEFO (earliest expiry first)
    return list.sort((a, b) => new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime())
  }, [medicines])

  const filteredBatches = useMemo(() => {
    return allBatches.filter((b) => {
      const q = searchQuery.toLowerCase().trim()
      const matchesSearch =
        !q ||
        b.brandName.toLowerCase().includes(q) ||
        b.genericName.toLowerCase().includes(q) ||
        b.batchNumber.toLowerCase().includes(q) ||
        b.manufacturer.toLowerCase().includes(q)

      const expInfo = getExpiryStatus(b.expiryDate)
      const matchesStatus =
        filterStatus === "all" ||
        (filterStatus === "expired" && expInfo.status === "expired") ||
        (filterStatus === "critical" && expInfo.status === "critical") ||
        (filterStatus === "warning" && expInfo.status === "warning") ||
        (filterStatus === "valid" && expInfo.status === "valid")

      return matchesSearch && matchesStatus
    })
  }, [allBatches, searchQuery, filterStatus])

  // Count summaries
  const expiredCount = allBatches.filter((b) => getExpiryStatus(b.expiryDate).status === "expired").length
  const criticalCount = allBatches.filter((b) => getExpiryStatus(b.expiryDate).status === "critical").length
  const warningCount = allBatches.filter((b) => getExpiryStatus(b.expiryDate).status === "warning").length
  const validCount = allBatches.filter((b) => getExpiryStatus(b.expiryDate).status === "valid").length

  return (
    <div className="space-y-4">
      {/* 1. TOP METRICS CARDS */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div
          onClick={() => setFilterStatus("expired")}
          className={`cursor-pointer rounded-2xl border p-3 transition-all ${
            filterStatus === "expired"
              ? "border-rose-500 bg-rose-50/70 dark:bg-rose-950/40 ring-1 ring-rose-500"
              : "border-border bg-card hover:border-rose-300"
          }`}
        >
          <div className="flex items-center justify-between text-xs text-rose-600 font-semibold">
            <span>Expired (Exp &lt; 0d)</span>
            <AlertTriangle className="h-4 w-4" />
          </div>
          <div className="mt-1 font-mono text-xl font-extrabold text-rose-600">
            {expiredCount} Batches
          </div>
          <p className="text-[10px] text-muted-foreground">Quarantine for company return</p>
        </div>

        <div
          onClick={() => setFilterStatus("critical")}
          className={`cursor-pointer rounded-2xl border p-3 transition-all ${
            filterStatus === "critical"
              ? "border-amber-500 bg-amber-50/70 dark:bg-amber-950/40 ring-1 ring-amber-500"
              : "border-border bg-card hover:border-amber-300"
          }`}
        >
          <div className="flex items-center justify-between text-xs text-amber-600 font-semibold">
            <span>Critical (&lt; 30 Days)</span>
            <Clock className="h-4 w-4" />
          </div>
          <div className="mt-1 font-mono text-xl font-extrabold text-amber-600">
            {criticalCount} Batches
          </div>
          <p className="text-[10px] text-muted-foreground">FEFO priority dispatch</p>
        </div>

        <div
          onClick={() => setFilterStatus("warning")}
          className={`cursor-pointer rounded-2xl border p-3 transition-all ${
            filterStatus === "warning"
              ? "border-orange-500 bg-orange-50/70 dark:bg-orange-950/40 ring-1 ring-orange-500"
              : "border-border bg-card hover:border-orange-300"
          }`}
        >
          <div className="flex items-center justify-between text-xs text-orange-600 font-semibold">
            <span>Near Expiry (&lt; 90 Days)</span>
            <Calendar className="h-4 w-4" />
          </div>
          <div className="mt-1 font-mono text-xl font-extrabold text-orange-600">
            {warningCount} Batches
          </div>
          <p className="text-[10px] text-muted-foreground">Monitor shelf rotation</p>
        </div>

        <div
          onClick={() => setFilterStatus("valid")}
          className={`cursor-pointer rounded-2xl border p-3 transition-all ${
            filterStatus === "valid"
              ? "border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/40 ring-1 ring-emerald-500"
              : "border-border bg-card hover:border-emerald-300"
          }`}
        >
          <div className="flex items-center justify-between text-xs text-emerald-600 font-semibold">
            <span>Safe &amp; Valid (&gt; 90 Days)</span>
            <CheckCircle2 className="h-4 w-4" />
          </div>
          <div className="mt-1 font-mono text-xl font-extrabold text-emerald-600 dark:text-emerald-400">
            {validCount} Batches
          </div>
          <p className="text-[10px] text-muted-foreground">Optimal stock life</p>
        </div>
      </div>

      {/* 2. SEARCH & FILTER BAR */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-sm">
          <Search className="absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search batch #, brand, or generic..."
            className="h-9 rounded-xl pl-8 text-xs"
          />
        </div>

        <div className="flex items-center gap-1 text-xs">
          {(["all", "critical", "warning", "expired", "valid"] as const).map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold capitalize transition-all ${
                filterStatus === st
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "border border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* 3. BATCH DATA TABLE */}
      <div className="rounded-2xl border border-border bg-card shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-border bg-muted/50 text-[11px] font-semibold text-muted-foreground uppercase">
              <tr>
                <th className="px-4 py-3">Medicine / Brand</th>
                <th className="px-4 py-3">Batch Number</th>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3">Mfg Date</th>
                <th className="px-4 py-3">Expiry Date</th>
                <th className="px-4 py-3">Expiry Status</th>
                <th className="px-4 py-3 text-right">Units in Stock</th>
                <th className="px-4 py-3 text-right">Total Valuation</th>
                <th className="px-4 py-3 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredBatches.map((b) => {
                const expInfo = getExpiryStatus(b.expiryDate)
                const totalValue = b.quantityUnits * b.tpRate

                return (
                  <tr
                    key={`${b.medicineId}-${b.batchNumber}`}
                    className={`hover:bg-muted/30 transition-colors ${
                      b.isQuarantined ? "bg-rose-50/20 dark:bg-rose-950/20" : ""
                    }`}
                  >
                    <td className="px-4 py-3">
                      <div className="font-bold text-foreground">{b.brandName}</div>
                      <div className="text-[11px] text-muted-foreground">{b.genericName}</div>
                    </td>
                    <td className="px-4 py-3 font-mono font-bold text-foreground">
                      #{b.batchNumber}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      <span className="flex items-center gap-1 font-mono text-[11px]">
                        <MapPin className="h-3 w-3 text-primary" />
                        {b.rackShelfLocation}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{b.mfgDate}</td>
                    <td className="px-4 py-3 font-mono font-semibold text-foreground">
                      {b.expiryDate}
                    </td>
                    <td className="px-4 py-3">
                      <Badge
                        variant="outline"
                        className="text-[10px] font-semibold"
                        style={{
                          borderColor: expInfo.colorVar,
                          color: expInfo.colorVar,
                        }}
                      >
                        {expInfo.badgeText}
                      </Badge>
                      {b.isQuarantined && (
                        <Badge variant="destructive" className="ml-1 text-[10px]">
                          Quarantined
                        </Badge>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right font-mono font-bold text-foreground">
                      {b.quantityUnits}
                    </td>
                    <td className="px-4 py-3 text-right font-mono font-medium text-foreground">
                      {formatBDT(totalValue)}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {!b.isQuarantined && expInfo.status === "expired" ? (
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => quarantineBatch(b.medicineId, b.batchNumber)}
                          className="h-7 text-[10px] font-bold"
                        >
                          <Archive className="mr-1 h-3 w-3" />
                          Quarantine
                        </Button>
                      ) : (
                        <span className="text-[10px] text-muted-foreground">
                          {b.isQuarantined ? "In Quarantine" : "Normal"}
                        </span>
                      )}
                    </td>
                  </tr>
                )
              })}

              {filteredBatches.length === 0 && (
                <tr>
                  <td colSpan={9} className="py-12 text-center text-muted-foreground">
                    No batches match the selected expiry filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
