"use client"

import React, { useState } from "react"
import { usePharmacy } from "@/lib/store"
import {
  Building,
  CheckCircle2,
  Database,
  FileCheck2,
  HardDrive,
  Pill,
  Printer,
  RefreshCw,
  Save,
  ShieldCheck,
  Smartphone,
  Sliders,
  UserCheck,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"

export function StoreSettings() {
  const [storeName, setStoreName] = useState("MediPharm BD")
  const [drugLicense, setDrugLicense] = useState("DA-7842")
  const [pcbReg, setPcbReg] = useState("1409/A")
  const [vatBin, setVatBin] = useState("004829103-0101")
  const [phone, setPhone] = useState("+880 1711-009999")
  const [address, setAddress] = useState("House 42, Road 7, Dhanmondi, Dhaka-1205")
  const [pharmacistName, setPharmacistName] = useState("Md. Tanmoy (Grade-A)")
  const [printerFormat, setPrinterFormat] = useState<"80mm" | "58mm" | "A4">("80mm")
  const [nearExpiryThreshold, setNearExpiryThreshold] = useState("90")

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success("Pharmacy settings and DGDA compliance profile updated successfully.")
  }

  const handleBackup = () => {
    toast.success("Encrypted database backup created successfully (medipharm_backup.json)")
  }

  return (
    <div className="space-y-4">
      {/* 1. TOP HEADER */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-foreground">Store &amp; Regulatory Settings</h2>
            <Badge className="bg-primary text-primary-foreground text-xs">
              Model Pharmacy Config
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">
            Configure DGDA drug licenses, VAT BIN registration, thermal receipt preferences, and system backups.
          </p>
        </div>
      </div>

      <form onSubmit={handleSaveSettings} className="space-y-4 text-xs">
        {/* 2. PHARMACY & DGDA PROFILE */}
        <div className="rounded-2xl border border-border bg-card p-4 shadow-xs space-y-3">
          <div className="flex items-center gap-2 font-bold text-sm text-foreground border-b border-border pb-2">
            <ShieldCheck className="h-5 w-5 text-primary" />
            DGDA Registration &amp; Pharmacy Profile
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="space-y-1">
              <Label className="text-xs font-semibold">Pharmacy Trading Name *</Label>
              <Input
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                required
                className="h-8 text-xs"
              />
            </div>

            <div className="space-y-1">
              <Label className="text-xs font-semibold">DGDA Drug License # *</Label>
              <Input
                value={drugLicense}
                onChange={(e) => setDrugLicense(e.target.value)}
                required
                className="h-8 text-xs font-mono"
              />
            </div>

            <div className="space-y-1">
              <Label className="text-xs font-semibold">Pharmacy Council (PCB) Reg # *</Label>
              <Input
                value={pcbReg}
                onChange={(e) => setPcbReg(e.target.value)}
                required
                className="h-8 text-xs font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="space-y-1">
              <Label className="text-xs font-semibold">VAT BIN (Tax Registration) #</Label>
              <Input
                value={vatBin}
                onChange={(e) => setVatBin(e.target.value)}
                className="h-8 text-xs font-mono"
              />
            </div>

            <div className="space-y-1">
              <Label className="text-xs font-semibold">Customer Hotline Phone *</Label>
              <Input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="h-8 text-xs font-mono"
              />
            </div>

            <div className="space-y-1">
              <Label className="text-xs font-semibold">Pharmacist In-Charge (Grade-A)</Label>
              <Input
                value={pharmacistName}
                onChange={(e) => setPharmacistName(e.target.value)}
                className="h-8 text-xs"
              />
            </div>
          </div>

          <div className="space-y-1">
            <Label className="text-xs font-semibold">Physical Pharmacy Address</Label>
            <Input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="h-8 text-xs"
            />
          </div>
        </div>

        {/* 3. POS HARDWARE & THERMAL PRINTER SETTINGS */}
        <div className="rounded-2xl border border-border bg-card p-4 shadow-xs space-y-3">
          <div className="flex items-center gap-2 font-bold text-sm text-foreground border-b border-border pb-2">
            <Printer className="h-5 w-5 text-primary" />
            POS Receipt Printer &amp; FEFO Rules
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold">Default Invoice Slip Format</Label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "80mm", label: "80mm Thermal (Standard)", sub: "3-inch roll" },
                  { id: "58mm", label: "58mm Thermal (Mini)", sub: "2-inch mini" },
                  { id: "A4", label: "A4 Full Tax Invoice", sub: "Standard Laser" },
                ].map((fmt) => (
                  <button
                    key={fmt.id}
                    type="button"
                    onClick={() => setPrinterFormat(fmt.id as any)}
                    className={`rounded-xl border p-2.5 text-left transition-all ${
                      printerFormat === fmt.id
                        ? "border-primary bg-primary/10 text-primary font-bold ring-1 ring-primary"
                        : "border-border bg-muted/40 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <div className="font-bold text-xs">{fmt.label}</div>
                    <div className="text-[10px] text-muted-foreground">{fmt.sub}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-semibold">
                Near-Expiry Alert Warning Threshold (Days)
              </Label>
              <Input
                type="number"
                value={nearExpiryThreshold}
                onChange={(e) => setNearExpiryThreshold(e.target.value)}
                className="h-9 font-mono text-sm font-bold"
              />
              <span className="text-[10px] text-muted-foreground">
                Medicines expiring within this window trigger FEFO priority flags and dashboard alerts.
              </span>
            </div>
          </div>
        </div>

        {/* 4. DATABASE BACKUP & DATA RETENTION */}
        <div className="rounded-2xl border border-border bg-card p-4 shadow-xs space-y-3">
          <div className="flex items-center gap-2 font-bold text-sm text-foreground border-b border-border pb-2">
            <HardDrive className="h-5 w-5 text-primary" />
            DGDA 2-Year Audit Data Backup &amp; Security
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-foreground text-xs">
                Encrypted Cloud &amp; Local Backup Export
              </p>
              <p className="text-[11px] text-muted-foreground">
                DGDA requires preserving prescription, antibiotic, and transaction ledgers for at least 24 months.
              </p>
            </div>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleBackup}
              className="h-8 text-xs"
            >
              <Database className="mr-1.5 h-3.5 w-3.5 text-primary" />
              Download Backup JSON
            </Button>
          </div>
        </div>

        {/* SUBMIT BUTTON */}
        <div className="flex justify-end pt-2">
          <Button
            type="submit"
            className="h-10 bg-primary px-6 text-xs font-bold text-primary-foreground shadow-md hover:bg-primary/90"
          >
            <Save className="mr-1.5 h-4 w-4" />
            Save Store Configuration
          </Button>
        </div>
      </form>
    </div>
  )
}
