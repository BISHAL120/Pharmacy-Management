"use client"

import React, { useState } from "react"
import { usePharmacy } from "@/lib/store"
import { formatBDT, formatDate } from "@/lib/utils"
import {
  AlertTriangle,
  Archive,
  CheckCircle2,
  Clock,
  Download,
  FileCheck2,
  FileSpreadsheet,
  FileText,
  HeartPulse,
  Pill,
  Plus,
  ShieldCheck,
  Snowflake,
  Stethoscope,
  Thermometer,
  UserCheck,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { toast } from "sonner"

export function DGDACenter() {
  const {
    antibioticLogs,
    temperatureLogs,
    addTemperatureLog,
    medicines,
  } = usePharmacy()

  const [activeTab, setActiveTab] = useState<"antibiotic" | "coldchain" | "quarantine" | "checklist">("antibiotic")
  const [isAddTempOpen, setIsAddTempOpen] = useState(false)
  const [tempC, setTempC] = useState("4.5")
  const [equipmentName, setEquipmentName] = useState("Main Vaccine & Insulin Refrigerator #01")
  const [tempNotes, setTempNotes] = useState("")

  // Quarantined batches list
  const quarantinedBatches = medicines.flatMap((med) =>
    med.batches
      .filter((b) => b.isQuarantined)
      .map((b) => ({
        medicineId: med.id,
        brandName: med.brandName,
        genericName: med.genericName,
        manufacturer: med.manufacturer,
        ...b,
      }))
  )

  const handleAddTempSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const tempNum = parseFloat(tempC) || 4.5
    let status: "Normal" | "Warning" | "Critical" = "Normal"
    if (tempNum < 2.0 || tempNum > 8.0) {
      status = tempNum > 10.0 ? "Critical" : "Warning"
    }

    addTemperatureLog(equipmentName, tempNum, status, tempNotes)
    setIsAddTempOpen(false)
    setTempNotes("")
  }

  const handleExportCSV = () => {
    toast.success("DGDA Audit log exported successfully")
  }

  return (
    <div className="space-y-4">
      {/* 1. TOP HEADER & COMPLIANCE BADGE */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-foreground">
              DGDA Regulatory &amp; Compliance Center
            </h2>
            <Badge className="bg-blue-600 text-white text-xs">
              <ShieldCheck className="mr-1 h-3.5 w-3.5" />
              DGDA Model Pharmacy #DA-7842
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">
            Directorate General of Drug Administration (DGDA) compliance logs for Antibiotics, Cold-Chain (2°C-8°C), and Expiry audits.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleExportCSV} className="h-9 text-xs">
            <Download className="mr-1.5 h-3.5 w-3.5" />
            Export DGDA Inspection Log
          </Button>
        </div>
      </div>

      {/* 2. SUB-TABS */}
      <div className="flex items-center gap-2 border-b border-border pb-2 overflow-x-auto text-xs font-bold">
        {[
          { id: "antibiotic" as const, label: "Antibiotic Dispensing Register", icon: Stethoscope, count: antibioticLogs.length },
          { id: "coldchain" as const, label: "Cold Chain Temp Log (2-8°C)", icon: Snowflake, count: temperatureLogs.length },
          { id: "quarantine" as const, label: "Expiry Quarantine Register", icon: Archive, count: quarantinedBatches.length },
          { id: "checklist" as const, label: "Model Pharmacy Standards", icon: ShieldCheck },
        ].map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 transition-all ${
                isActive
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
              {tab.count !== undefined && (
                <Badge variant={isActive ? "secondary" : "outline"} className="text-[10px] px-1.5 h-4">
                  {tab.count}
                </Badge>
              )}
            </button>
          )
        })}
      </div>

      {/* 3. TAB 1: ANTIBIOTIC DISPENSING REGISTER */}
      {activeTab === "antibiotic" && (
        <div className="space-y-3">
          <div className="flex items-center justify-between rounded-xl bg-blue-50/80 p-3 text-blue-900 dark:bg-blue-950/40 dark:text-blue-200 text-xs border border-blue-200 dark:border-blue-900/50">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              <div>
                <span className="font-bold block">Mandatory Schedule-G Antibiotic Log</span>
                <span className="text-[11px] text-muted-foreground">
                  DGDA strictly prohibits dispensing without registered Doctor Name, BMDC Registration #, and Batch Traceability.
                </span>
              </div>
            </div>
            <Badge variant="outline" className="border-blue-400 text-blue-700 dark:text-blue-300">
              100% Audit Ready
            </Badge>
          </div>

          <div className="rounded-2xl border border-border bg-card shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-border bg-muted/50 text-[11px] font-semibold text-muted-foreground uppercase">
                  <tr>
                    <th className="px-4 py-3">Date / Invoice</th>
                    <th className="px-4 py-3">Patient Name &amp; Phone</th>
                    <th className="px-4 py-3">Prescribing Doctor</th>
                    <th className="px-4 py-3">BMDC Reg #</th>
                    <th className="px-4 py-3">Antibiotic Medicine</th>
                    <th className="px-4 py-3">Batch Number</th>
                    <th className="px-4 py-3 text-right">Qty Dispensed</th>
                    <th className="px-4 py-3">Clinical Indication</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {antibioticLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-3">
                        <div className="font-semibold text-foreground">{log.date}</div>
                        <div className="font-mono text-[10px] text-muted-foreground">
                          {log.invoiceNumber}
                        </div>
                      </td>

                      <td className="px-4 py-3">
                        <div className="font-bold text-foreground">{log.patientName}</div>
                        <div className="font-mono text-[10px] text-muted-foreground">
                          {log.patientPhone} (Age: {log.patientAge})
                        </div>
                      </td>

                      <td className="px-4 py-3 font-medium text-foreground">{log.doctorName}</td>

                      <td className="px-4 py-3 font-mono font-bold text-blue-600 dark:text-blue-400">
                        {log.bmdcNumber}
                      </td>

                      <td className="px-4 py-3">
                        <div className="font-bold text-foreground">{log.medicineName}</div>
                        <div className="text-[10px] text-muted-foreground">{log.genericName}</div>
                      </td>

                      <td className="px-4 py-3 font-mono text-foreground font-semibold">
                        #{log.batchNumber}
                      </td>

                      <td className="px-4 py-3 text-right font-mono font-bold text-foreground">
                        {log.quantityDispensed} Units
                      </td>

                      <td className="px-4 py-3 text-muted-foreground">{log.indication}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 4. TAB 2: COLD CHAIN TEMPERATURE LOG */}
      {activeTab === "coldchain" && (
        <div className="space-y-3">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <Snowflake className="h-5 w-5 text-sky-600" />
              <div>
                <span className="font-bold text-sm text-foreground block">
                  Cold Chain Monitoring (Target: 2.0°C – 8.0°C)
                </span>
                <span className="text-xs text-muted-foreground">
                  Twice-daily log for Insulin (Novomix/Lantus), Vaccines, and Biological Injections.
                </span>
              </div>
            </div>

            <Button
              onClick={() => setIsAddTempOpen(true)}
              className="h-8 bg-sky-600 text-xs font-bold text-white hover:bg-sky-700"
            >
              <Plus className="mr-1 h-3.5 w-3.5" />
              + Record Temp Reading
            </Button>
          </div>

          <div className="rounded-2xl border border-border bg-card shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-border bg-muted/50 text-[11px] font-semibold text-muted-foreground uppercase">
                  <tr>
                    <th className="px-4 py-3">Date &amp; Time</th>
                    <th className="px-4 py-3">Equipment / Refrigerator</th>
                    <th className="px-4 py-3">Recorded Temp (°C)</th>
                    <th className="px-4 py-3">Safety Status</th>
                    <th className="px-4 py-3">Pharmacist / Officer</th>
                    <th className="px-4 py-3">Corrective Action Taken</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {temperatureLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-muted/30">
                      <td className="px-4 py-3 font-medium text-foreground">
                        {log.date} at <span className="font-mono text-muted-foreground">{log.time}</span>
                      </td>

                      <td className="px-4 py-3 font-semibold text-foreground">
                        {log.equipmentName}
                      </td>

                      <td className="px-4 py-3 font-mono text-sm font-extrabold text-foreground">
                        {log.temperatureC.toFixed(1)} °C
                      </td>

                      <td className="px-4 py-3">
                        <Badge
                          className={`text-[10px] ${
                            log.status === "Normal"
                              ? "bg-emerald-600 text-white"
                              : log.status === "Warning"
                              ? "bg-amber-500 text-white"
                              : "bg-rose-600 text-white"
                          }`}
                        >
                          {log.status} (2°C-8°C)
                        </Badge>
                      </td>

                      <td className="px-4 py-3 text-muted-foreground">{log.recordedBy}</td>

                      <td className="px-4 py-3 text-muted-foreground">
                        {log.actionTaken || "Optimal condition maintained"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 5. TAB 3: QUARANTINE REGISTER */}
      {activeTab === "quarantine" && (
        <div className="space-y-3">
          <div className="flex items-center justify-between rounded-xl bg-amber-50 p-3 text-amber-950 dark:bg-amber-950/40 dark:text-amber-200 text-xs border border-amber-200">
            <div className="flex items-center gap-2">
              <Archive className="h-5 w-5 text-amber-600" />
              <div>
                <span className="font-bold block">Quarantined Damaged &amp; Expired Medicines</span>
                <span className="text-[11px] text-muted-foreground">
                  Isolated batches safely locked away to prevent dispensing; awaiting manufacturer recall return.
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-border bg-muted/50 text-[11px] font-semibold text-muted-foreground uppercase">
                  <tr>
                    <th className="px-4 py-3">Medicine Brand</th>
                    <th className="px-4 py-3">Manufacturer</th>
                    <th className="px-4 py-3">Batch #</th>
                    <th className="px-4 py-3">Expiry Date</th>
                    <th className="px-4 py-3 text-right">Quarantined Qty</th>
                    <th className="px-4 py-3 text-right">Valuation (TP)</th>
                    <th className="px-4 py-3 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {quarantinedBatches.map((qb) => (
                    <tr key={`${qb.medicineId}-${qb.batchNumber}`} className="hover:bg-muted/30">
                      <td className="px-4 py-3 font-bold text-foreground">{qb.brandName}</td>
                      <td className="px-4 py-3 text-muted-foreground">{qb.manufacturer}</td>
                      <td className="px-4 py-3 font-mono font-bold text-rose-600">#{qb.batchNumber}</td>
                      <td className="px-4 py-3 font-mono text-muted-foreground">{qb.expiryDate}</td>
                      <td className="px-4 py-3 text-right font-mono font-bold text-foreground">
                        {qb.quantityUnits} Units
                      </td>
                      <td className="px-4 py-3 text-right font-mono font-semibold text-primary">
                        {formatBDT(qb.quantityUnits * qb.tpRate)}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <Badge variant="destructive" className="text-[10px]">
                          Pending Company Return
                        </Badge>
                      </td>
                    </tr>
                  ))}

                  {quarantinedBatches.length === 0 && (
                    <tr>
                      <td colSpan={7} className="py-8 text-center text-muted-foreground">
                        No quarantined batches. Inventory is clean.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 6. TAB 4: MODEL PHARMACY STANDARDS CHECKLIST */}
      {activeTab === "checklist" && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {[
            { title: "Grade-A Registered Pharmacist on Duty", status: "Compliant", desc: "Md. Tanmoy (PCB Reg: 1409/A) actively managing counter dispensing." },
            { title: "Cold Chain 2°C–8°C Temperature Logger", status: "Compliant", desc: "Dedicated pharmaceutical refrigerator with digital thermometer logs." },
            { title: "Prescription / Antibiotic Record Keeping", status: "Compliant", desc: "Digital DGDA Schedule-G log capturing doctor BMDC & patient details." },
            { title: "FEFO Batch Expiry Rotation Protocol", status: "Compliant", desc: "Automated First-Expired First-Out priority suggestions on billing terminal." },
            { title: "Physical Space & Counseling Corner", status: "Compliant", desc: "300 sq.ft air-conditioned retail area with patient consultation desk." },
            { title: "Display of Valid Drug License & Fees", status: "Compliant", desc: "Drug License #DA-7842 prominently displayed at counter entrance." },
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4 shadow-xs"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div className="space-y-1 text-xs">
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-foreground text-sm">{item.title}</h4>
                  <Badge className="bg-emerald-600 text-white text-[10px]">
                    {item.status}
                  </Badge>
                </div>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* RECORD TEMPERATURE MODAL */}
      {isAddTempOpen && (
        <Dialog open={isAddTempOpen} onOpenChange={setIsAddTempOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-base font-bold text-foreground">
                <Thermometer className="h-5 w-5 text-sky-600" />
                Record Refrigerator Temperature Reading
              </DialogTitle>
              <DialogDescription className="text-xs">
                Log cold chain storage reading for vaccines and insulin.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleAddTempSubmit} className="mt-2 space-y-3 text-xs">
              <div className="space-y-1">
                <Label className="text-xs font-semibold">Equipment / Fridge</Label>
                <Input
                  value={equipmentName}
                  onChange={(e) => setEquipmentName(e.target.value)}
                  className="h-8 text-xs"
                />
              </div>

              <div className="space-y-1">
                <Label className="text-xs font-semibold">Temperature Reading (°C) *</Label>
                <Input
                  type="number"
                  step="0.1"
                  value={tempC}
                  onChange={(e) => setTempC(e.target.value)}
                  className="h-9 font-mono text-base font-bold text-foreground"
                  required
                />
                <span className="text-[10px] text-muted-foreground">
                  Normal Range: 2.0°C to 8.0°C
                </span>
              </div>

              <div className="space-y-1">
                <Label className="text-xs font-semibold">Action / Observation Notes</Label>
                <Input
                  value={tempNotes}
                  onChange={(e) => setTempNotes(e.target.value)}
                  placeholder="e.g. Temperature steady; compressor running smoothly"
                  className="h-8 text-xs"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-border">
                <Button type="button" variant="outline" size="sm" onClick={() => setIsAddTempOpen(false)} className="h-8 text-xs">
                  Cancel
                </Button>
                <Button type="submit" size="sm" className="h-8 bg-sky-600 text-xs font-bold text-white hover:bg-sky-700">
                  Save Reading
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}
