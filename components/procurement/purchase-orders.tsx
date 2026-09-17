"use client"

import React, { useState } from "react"
import { usePharmacy } from "@/lib/store"
import { PurchaseOrder, Supplier, Medicine } from "@/lib/types"
import { formatBDT, formatDate } from "@/lib/utils"
import {
  AlertCircle,
  Building,
  CheckCircle2,
  Clock,
  Download,
  FileCheck,
  Layers,
  PackageCheck,
  Plus,
  Search,
  Sparkles,
  Truck,
  X,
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function PurchaseOrders() {
  const { suppliers, medicines, purchaseOrders, createPurchaseOrder, receiveGRN } = usePharmacy()
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [selectedPOForGRN, setSelectedPOForGRN] = useState<PurchaseOrder | null>(null)

  // New PO State
  const [selectedSupplierId, setSelectedSupplierId] = useState<string>(suppliers[0]?.id || "")
  const [orderItems, setOrderItems] = useState<
    { medicineId: string; brandName: string; quantityUnits: number; unitTpPrice: number }[]
  >([])

  // GRN State
  const [grnBatchNumber, setGrnBatchNumber] = useState("")
  const [grnMfgDate, setGrnMfgDate] = useState("")
  const [grnExpiryDate, setGrnExpiryDate] = useState("")

  // Low stock auto-suggest
  const handleAutoSuggestLowStock = () => {
    const lowStockMeds = medicines.filter((m) => {
      const total = m.batches.reduce((s, b) => s + (b.isQuarantined ? 0 : b.quantityUnits), 0)
      return total <= m.minStockAlert
    })

    const suggested = lowStockMeds.map((m) => ({
      medicineId: m.id,
      brandName: m.brandName,
      quantityUnits: 200, // Reorder batch size
      unitTpPrice: m.tpPrice,
    }))

    setOrderItems(suggested)
  }

  const handleAddItemToPO = (med: Medicine) => {
    if (orderItems.some((it) => it.medicineId === med.id)) return
    setOrderItems((prev) => [
      ...prev,
      {
        medicineId: med.id,
        brandName: med.brandName,
        quantityUnits: 100,
        unitTpPrice: med.tpPrice,
      },
    ])
  }

  const handleUpdateItemQty = (medId: string, qty: number) => {
    setOrderItems((prev) =>
      prev.map((it) => (it.medicineId === medId ? { ...it, quantityUnits: qty } : it))
    )
  }

  const handleRemoveItem = (medId: string) => {
    setOrderItems((prev) => prev.filter((it) => it.medicineId !== medId))
  }

  const handleCreatePOSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (orderItems.length === 0 || !selectedSupplierId) return

    createPurchaseOrder(selectedSupplierId, orderItems)
    setIsCreateModalOpen(false)
    setOrderItems([])
  }

  const handleReceiveGRNSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedPOForGRN || !grnBatchNumber || !grnExpiryDate) return

    const mfg = grnMfgDate || new Date().toISOString().split("T")[0]
    receiveGRN(selectedPOForGRN.id, grnBatchNumber, mfg, grnExpiryDate)
    setSelectedPOForGRN(null)
    setGrnBatchNumber("")
    setGrnMfgDate("")
    setGrnExpiryDate("")
  }

  return (
    <div className="space-y-4">
      {/* 1. TOP BAR */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-foreground">
              Procurement &amp; Purchase Orders (POs)
            </h2>
            <Badge variant="outline" className="border-primary text-primary text-xs">
              {purchaseOrders.length} Orders
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">
            Manage pharmaceutical stock procurement from Square, Beximco, Incepta, etc. with GRN batch intake.
          </p>
        </div>

        <Button
          onClick={() => {
            setIsCreateModalOpen(true)
            handleAutoSuggestLowStock()
          }}
          className="h-9 bg-primary text-xs font-bold text-primary-foreground shadow-md hover:bg-primary/90"
        >
          <Plus className="mr-1.5 h-4 w-4" />
          + Create Purchase Order
        </Button>
      </div>

      {/* 2. PURCHASE ORDERS TABLE */}
      <div className="rounded-2xl border border-border bg-card shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-border bg-muted/50 text-[11px] font-semibold text-muted-foreground uppercase">
              <tr>
                <th className="px-4 py-3">PO Number</th>
                <th className="px-4 py-3">Supplier Name</th>
                <th className="px-4 py-3">Issue Date</th>
                <th className="px-4 py-3">Expected Delivery</th>
                <th className="px-4 py-3 text-right">Items Ordered</th>
                <th className="px-4 py-3 text-right">Total Trade Value</th>
                <th className="px-4 py-3 text-center">Status</th>
                <th className="px-4 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {purchaseOrders.map((po) => (
                <tr key={po.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 font-mono font-bold text-foreground">{po.poNumber}</td>
                  <td className="px-4 py-3 font-semibold text-foreground">{po.supplierName}</td>
                  <td className="px-4 py-3 text-muted-foreground">{formatDate(po.createdAt)}</td>
                  <td className="px-4 py-3 text-muted-foreground">{po.expectedDeliveryDate}</td>
                  <td className="px-4 py-3 text-right font-mono text-foreground font-medium">
                    {po.items.length} Products
                  </td>
                  <td className="px-4 py-3 text-right font-mono font-bold text-primary">
                    {formatBDT(po.totalAmount)}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Badge
                      variant={po.status === "Received" ? "default" : "outline"}
                      className={`text-[10px] ${
                        po.status === "Received"
                          ? "bg-emerald-600 text-white"
                          : "border-amber-500 text-amber-600"
                      }`}
                    >
                      {po.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-center">
                    {po.status === "Sent" ? (
                      <Button
                        size="sm"
                        onClick={() => setSelectedPOForGRN(po)}
                        className="h-7 bg-primary px-2.5 text-xs font-bold text-primary-foreground hover:bg-primary/90"
                      >
                        <PackageCheck className="mr-1 h-3.5 w-3.5" />
                        Receive GRN
                      </Button>
                    ) : (
                      <span className="text-[10px] text-emerald-600 font-semibold flex items-center justify-center gap-1">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Received
                      </span>
                    )}
                  </td>
                </tr>
              ))}

              {purchaseOrders.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-muted-foreground">
                    <Truck className="mx-auto h-8 w-8 text-muted-foreground/50" />
                    <p className="mt-2 font-medium">No purchase orders created yet.</p>
                    <p className="text-[11px]">Click &quot;+ Create Purchase Order&quot; to order stock.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 3. CREATE PURCHASE ORDER MODAL */}
      {isCreateModalOpen && (
        <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-base font-bold text-foreground">
                <Truck className="h-5 w-5 text-primary" />
                Issue New Purchase Order (PO)
              </DialogTitle>
              <DialogDescription className="text-xs">
                Select pharmaceutical company depot and specify batch reorder quantities.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleCreatePOSubmit} className="mt-2 space-y-3.5 text-xs max-h-[70vh] overflow-y-auto pr-1">
              {/* Supplier Selector */}
              <div className="space-y-1">
                <Label className="text-xs font-semibold">Select Pharmaceutical Supplier *</Label>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {suppliers.map((sup) => (
                    <button
                      key={sup.id}
                      type="button"
                      onClick={() => setSelectedSupplierId(sup.id)}
                      className={`rounded-xl border p-2 text-left transition-all ${
                        selectedSupplierId === sup.id
                          ? "border-primary bg-primary/10 text-primary font-bold ring-1 ring-primary"
                          : "border-border bg-card text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <div className="font-bold text-xs truncate leading-tight">{sup.companyName}</div>
                      <div className="text-[10px] text-muted-foreground truncate">{sup.representativeName}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Low Stock Auto-Suggest Banner */}
              <div className="flex items-center justify-between rounded-xl bg-primary/10 p-2.5 text-primary">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4" />
                  <span className="font-semibold">AI Low-Stock Reorder Assist</span>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={handleAutoSuggestLowStock}
                  className="h-7 text-xs bg-card"
                >
                  Prefill Low-Stock Items
                </Button>
              </div>

              {/* Order Items Table */}
              <div className="rounded-xl border border-border bg-card p-3 space-y-2">
                <div className="font-bold text-foreground">Order Items ({orderItems.length})</div>
                <div className="divide-y divide-border max-h-48 overflow-y-auto">
                  {orderItems.map((item) => (
                    <div key={item.medicineId} className="flex items-center justify-between py-2">
                      <div>
                        <span className="font-bold text-foreground">{item.brandName}</span>
                        <span className="text-[10px] text-muted-foreground block">
                          Trade Cost: {formatBDT(item.unitTpPrice)}/unit
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1">
                          <span className="text-muted-foreground text-[10px]">Units:</span>
                          <Input
                            type="number"
                            min={10}
                            step={10}
                            value={item.quantityUnits}
                            onChange={(e) =>
                              handleUpdateItemQty(item.medicineId, parseInt(e.target.value) || 10)
                            }
                            className="h-7 w-20 font-mono text-xs font-bold"
                          />
                        </div>

                        <span className="font-mono font-bold text-foreground w-20 text-right">
                          {formatBDT(item.quantityUnits * item.unitTpPrice)}
                        </span>

                        <button
                          type="button"
                          onClick={() => handleRemoveItem(item.medicineId)}
                          className="text-muted-foreground hover:text-rose-600"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}

                  {orderItems.length === 0 && (
                    <div className="py-6 text-center text-muted-foreground">
                      No medicines in order. Add items below or prefill low-stock.
                    </div>
                  )}
                </div>
              </div>

              {/* Add More Items Pills */}
              <div className="space-y-1">
                <Label className="text-[11px] text-muted-foreground">Add Products to PO:</Label>
                <div className="flex flex-wrap gap-1 max-h-24 overflow-y-auto">
                  {medicines.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => handleAddItemToPO(m)}
                      className="rounded-md border border-border bg-muted/60 px-2 py-0.5 text-[10px] hover:border-primary hover:text-primary"
                    >
                      + {m.brandName}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-2 pt-2 border-t border-border">
                <Button type="button" variant="outline" size="sm" onClick={() => setIsCreateModalOpen(false)} className="h-8 text-xs">
                  Cancel
                </Button>
                <Button
                  type="submit"
                  size="sm"
                  disabled={orderItems.length === 0}
                  className="h-8 bg-primary text-xs font-bold text-primary-foreground hover:bg-primary/90"
                >
                  Issue Purchase Order
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      )}

      {/* 4. GRN RECEIVING MODAL */}
      {selectedPOForGRN && (
        <Dialog open={!!selectedPOForGRN} onOpenChange={(open) => !open && setSelectedPOForGRN(null)}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-base font-bold text-foreground">
                <PackageCheck className="h-5 w-5 text-emerald-600" />
                Goods Received Note (GRN) Intake
              </DialogTitle>
              <DialogDescription className="text-xs">
                Record manufacturer batch number and expiry date to accept stock into inventory.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleReceiveGRNSubmit} className="mt-2 space-y-3 text-xs">
              <div className="rounded-xl border border-border bg-muted/40 p-2.5 space-y-1">
                <div className="font-bold text-foreground">{selectedPOForGRN.poNumber}</div>
                <div className="text-[11px] text-muted-foreground">
                  Supplier: {selectedPOForGRN.supplierName} • {selectedPOForGRN.items.length} Products
                </div>
              </div>

              <div className="space-y-1">
                <Label className="text-xs font-semibold">Incoming Batch Number *</Label>
                <Input
                  value={grnBatchNumber}
                  onChange={(e) => setGrnBatchNumber(e.target.value)}
                  placeholder="e.g. SQ-AP2609"
                  required
                  className="h-8 font-mono text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <Label className="text-xs font-semibold">Mfg Date</Label>
                  <Input
                    type="date"
                    value={grnMfgDate}
                    onChange={(e) => setGrnMfgDate(e.target.value)}
                    className="h-8 font-mono text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs font-semibold">Expiry Date *</Label>
                  <Input
                    type="date"
                    value={grnExpiryDate}
                    onChange={(e) => setGrnExpiryDate(e.target.value)}
                    required
                    className="h-8 font-mono text-xs"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-border">
                <Button type="button" variant="outline" size="sm" onClick={() => setSelectedPOForGRN(null)} className="h-8 text-xs">
                  Cancel
                </Button>
                <Button type="submit" size="sm" className="h-8 bg-emerald-600 text-xs font-bold text-white hover:bg-emerald-700">
                  Accept Stock &amp; Update Batches
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}
