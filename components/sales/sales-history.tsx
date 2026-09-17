"use client"

import React, { useState, useMemo } from "react"
import { usePharmacy } from "@/lib/store"
import { SaleTransaction } from "@/lib/types"
import { formatBDT, formatDateTime } from "@/lib/utils"
import { ReceiptModal } from "../pos/receipt-modal"
import {
  AlertCircle,
  ArrowDownLeft,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Eye,
  FileText,
  Filter,
  Pill,
  Printer,
  Receipt,
  RotateCcw,
  Search,
  User,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

export function SalesHistory() {
  const { salesHistory, refundSale } = usePharmacy()
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("All")
  const [selectedTransaction, setSelectedTransaction] = useState<SaleTransaction | null>(null)
  const [reprintTransaction, setReprintTransaction] = useState<SaleTransaction | null>(null)
  const [showRefundConfirm, setShowRefundConfirm] = useState(false)
  const [refundReason, setRefundReason] = useState("Patient requested return within 24h")

  const filteredSales = useMemo(() => {
    return salesHistory.filter((sale) => {
      const q = searchQuery.toLowerCase().trim()
      const matchesSearch =
        !q ||
        sale.invoiceNumber.toLowerCase().includes(q) ||
        (sale.customerName && sale.customerName.toLowerCase().includes(q)) ||
        (sale.customerPhone && sale.customerPhone.includes(q)) ||
        sale.items.some((i) => i.medicine.brandName.toLowerCase().includes(q))

      const matchesStatus = statusFilter === "All" || sale.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [salesHistory, searchQuery, statusFilter])

  // Total summary
  const totalSalesRevenue = salesHistory
    .filter((s) => s.status === "Completed")
    .reduce((sum, s) => sum + s.grandTotal, 0)

  const totalInvoicesCount = salesHistory.length

  const handleRefund = () => {
    if (!selectedTransaction) return
    refundSale(selectedTransaction.id, refundReason)
    setShowRefundConfirm(false)
    setSelectedTransaction(null)
  }

  return (
    <div className="space-y-4">
      {/* 1. TOP HEADER & SALES SUMMARY */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-foreground">Sales &amp; Invoice History</h2>
            <Badge variant="outline" className="border-primary text-primary text-xs">
              {totalInvoicesCount} Invoices
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">
            Complete transaction register with audit logs, reprint capabilities, and item-level returns.
          </p>
        </div>

        {/* Sales Stats Banner */}
        <div className="flex items-center gap-3">
          <div className="rounded-xl border border-border bg-card px-3.5 py-2 shadow-xs">
            <span className="text-[10px] text-muted-foreground block font-medium">
              Total Invoiced Revenue
            </span>
            <span className="font-mono text-base font-extrabold text-primary">
              {formatBDT(totalSalesRevenue)}
            </span>
          </div>
        </div>
      </div>

      {/* 2. SEARCH & FILTER BAR */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-sm">
          <Search className="absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search invoice #, customer name, or medicine..."
            className="h-9 rounded-xl pl-8 text-xs"
          />
        </div>

        <div className="flex items-center gap-1 text-xs">
          {["All", "Completed", "Refunded"].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold capitalize transition-all ${
                statusFilter === st
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "border border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* 3. INVOICES TABLE */}
      <div className="rounded-2xl border border-border bg-card shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-border bg-muted/50 text-[11px] font-semibold text-muted-foreground uppercase">
              <tr>
                <th className="px-4 py-3">Invoice #</th>
                <th className="px-4 py-3">Date &amp; Time</th>
                <th className="px-4 py-3">Patient / Customer</th>
                <th className="px-4 py-3">Cashier</th>
                <th className="px-4 py-3">Payment Tender</th>
                <th className="px-4 py-3 text-right">Items</th>
                <th className="px-4 py-3 text-right">Grand Total</th>
                <th className="px-4 py-3 text-center">Status</th>
                <th className="px-4 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredSales.map((sale) => {
                const isRefunded = sale.status === "Refunded"

                return (
                  <tr
                    key={sale.id}
                    className={`hover:bg-muted/30 transition-colors ${
                      isRefunded ? "opacity-60 bg-rose-50/10" : ""
                    }`}
                  >
                    <td className="px-4 py-3 font-mono font-bold text-foreground">
                      {sale.invoiceNumber}
                    </td>

                    <td className="px-4 py-3 text-muted-foreground">
                      {formatDateTime(sale.timestamp)}
                    </td>

                    <td className="px-4 py-3">
                      <div className="font-semibold text-foreground">{sale.customerName}</div>
                      <div className="text-[10px] text-muted-foreground">{sale.customerPhone || "-"}</div>
                    </td>

                    <td className="px-4 py-3 text-muted-foreground">
                      {sale.cashierName.split(" ")[0]}
                    </td>

                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1">
                        {sale.payments.map((p, idx) => (
                          <Badge
                            key={idx}
                            variant="secondary"
                            className="capitalize text-[10px] font-semibold"
                          >
                            {p.method}
                          </Badge>
                        ))}
                      </div>
                    </td>

                    <td className="px-4 py-3 text-right font-mono font-medium text-foreground">
                      {sale.items.length} Medicines
                    </td>

                    <td className="px-4 py-3 text-right font-mono font-bold text-foreground">
                      {formatBDT(sale.grandTotal)}
                    </td>

                    <td className="px-4 py-3 text-center">
                      <Badge
                        variant={isRefunded ? "destructive" : "outline"}
                        className={`text-[10px] ${
                          !isRefunded ? "border-emerald-500 text-emerald-600 dark:text-emerald-400" : ""
                        }`}
                      >
                        {sale.status}
                      </Badge>
                    </td>

                    <td className="px-4 py-3 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setSelectedTransaction(sale)}
                          className="h-7 px-2 text-xs"
                        >
                          <Eye className="mr-1 h-3 w-3" />
                          View
                        </Button>

                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setReprintTransaction(sale)}
                          title="Reprint Thermal Receipt"
                          className="h-7 w-7 p-0 text-muted-foreground hover:text-foreground"
                        >
                          <Printer className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                )
              })}

              {filteredSales.length === 0 && (
                <tr>
                  <td colSpan={9} className="py-12 text-center text-muted-foreground">
                    No sales invoices match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* INVOICE DETAILS DRAWER/MODAL */}
      {selectedTransaction && (
        <Dialog open={!!selectedTransaction} onOpenChange={(open) => !open && setSelectedTransaction(null)}>
          <DialogContent className="max-w-xl">
            <DialogHeader>
              <div className="flex items-center justify-between">
                <div>
                  <DialogTitle className="text-base font-bold text-foreground">
                    Invoice Details: {selectedTransaction.invoiceNumber}
                  </DialogTitle>
                  <DialogDescription className="text-xs">
                    Issued on {formatDateTime(selectedTransaction.timestamp)} by{" "}
                    {selectedTransaction.cashierName}
                  </DialogDescription>
                </div>
                <Badge
                  variant={selectedTransaction.status === "Refunded" ? "destructive" : "default"}
                  className="text-xs"
                >
                  {selectedTransaction.status}
                </Badge>
              </div>
            </DialogHeader>

            <div className="mt-2 space-y-3 text-xs max-h-[60vh] overflow-y-auto pr-1">
              {/* Patient & Doctor Banner */}
              <div className="grid grid-cols-2 gap-2 rounded-xl border border-border bg-muted/40 p-2.5">
                <div>
                  <span className="text-[10px] text-muted-foreground block">Patient Details</span>
                  <span className="font-bold text-foreground">{selectedTransaction.customerName}</span>
                  <span className="text-[11px] text-muted-foreground block">
                    {selectedTransaction.customerPhone || "Walk-In"}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-muted-foreground block">Prescribing Doctor</span>
                  <span className="font-bold text-foreground">
                    {selectedTransaction.doctorName || "N/A (OTC Sale)"}
                  </span>
                  {selectedTransaction.bmdcNumber && (
                    <span className="font-mono text-[10px] text-muted-foreground block">
                      BMDC: {selectedTransaction.bmdcNumber}
                    </span>
                  )}
                </div>
              </div>

              {/* Itemized Table */}
              <div className="rounded-xl border border-border bg-card p-3 space-y-2">
                <div className="font-bold text-foreground">Dispensed Medicines</div>
                <div className="divide-y divide-border">
                  {selectedTransaction.items.map((item) => (
                    <div key={item.cartItemId} className="py-2 space-y-1">
                      <div className="flex items-center justify-between font-semibold text-foreground">
                        <span>
                          {item.medicine.brandName} ({item.medicine.strength})
                        </span>
                        <span className="font-mono">{formatBDT(item.totalPrice)}</span>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                        <span>
                          Batch: <strong className="font-mono text-foreground">#{item.selectedBatchNumber}</strong> • Qty:{" "}
                          {item.quantity} {item.unitType} (@{formatBDT(item.unitPrice)})
                        </span>
                        {item.dosageInstruction && (
                          <span className="font-semibold text-emerald-700 bg-emerald-50 px-1 rounded">
                            {item.dosageInstruction}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Financial Totals */}
              <div className="space-y-1 rounded-xl bg-muted/50 p-3 text-xs">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal:</span>
                  <span className="font-mono font-medium text-foreground">
                    {formatBDT(selectedTransaction.subtotal)}
                  </span>
                </div>
                {selectedTransaction.discountTotal > 0 && (
                  <div className="flex justify-between text-rose-600">
                    <span>Discount:</span>
                    <span className="font-mono font-medium">
                      -{formatBDT(selectedTransaction.discountTotal)}
                    </span>
                  </div>
                )}
                {selectedTransaction.vatTotal > 0 && (
                  <div className="flex justify-between text-muted-foreground">
                    <span>VAT:</span>
                    <span className="font-mono font-medium text-foreground">
                      +{formatBDT(selectedTransaction.vatTotal)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between font-bold text-sm border-t border-border pt-1">
                  <span>Grand Total:</span>
                  <span className="font-mono text-primary">
                    {formatBDT(selectedTransaction.grandTotal)}
                  </span>
                </div>
              </div>

              {/* ACTIONS */}
              <div className="flex items-center justify-between border-t border-border pt-2">
                {selectedTransaction.status === "Completed" && (
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => setShowRefundConfirm(true)}
                    className="h-8 text-xs"
                  >
                    <RotateCcw className="mr-1.5 h-3.5 w-3.5" />
                    Refund / Return Invoice
                  </Button>
                )}

                <div className="flex items-center gap-2 ml-auto">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedTransaction(null)}
                    className="h-8 text-xs"
                  >
                    Close
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => {
                      setReprintTransaction(selectedTransaction)
                    }}
                    className="h-8 bg-primary text-xs font-bold text-primary-foreground hover:bg-primary/90"
                  >
                    <Printer className="mr-1.5 h-3.5 w-3.5" />
                    Print Receipt
                  </Button>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* REFUND CONFIRMATION MODAL */}
      {showRefundConfirm && (
        <Dialog open={showRefundConfirm} onOpenChange={setShowRefundConfirm}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="text-base font-bold text-rose-600 flex items-center gap-2">
                <AlertCircle className="h-5 w-5" />
                Confirm Invoice Refund &amp; Restock
              </DialogTitle>
              <DialogDescription className="text-xs">
                This will mark the invoice as refunded and return all items back into active batch inventory.
              </DialogDescription>
            </DialogHeader>

            <div className="mt-2 space-y-3 text-xs">
              <div className="space-y-1">
                <span className="font-semibold text-foreground">Refund Reason:</span>
                <Input
                  value={refundReason}
                  onChange={(e) => setRefundReason(e.target.value)}
                  className="h-8 text-xs"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <Button variant="outline" size="sm" onClick={() => setShowRefundConfirm(false)} className="h-8 text-xs">
                  Cancel
                </Button>
                <Button variant="destructive" size="sm" onClick={handleRefund} className="h-8 text-xs font-bold">
                  Confirm Refund &amp; Restock
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* RECEIPT REPRINT MODAL */}
      <ReceiptModal
        transaction={reprintTransaction}
        isOpen={!!reprintTransaction}
        onClose={() => setReprintTransaction(null)}
      />
    </div>
  )
}
