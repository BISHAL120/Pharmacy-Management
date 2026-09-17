"use client"

import React, { useState } from "react"
import { SaleTransaction } from "@/lib/types"
import { formatBDT, formatDateTime } from "@/lib/utils"
import { Check, Copy, Download, FileText, Pill, Printer, Share2, ShieldCheck, X } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"

interface ReceiptModalProps {
  transaction: SaleTransaction | null
  isOpen: boolean
  onClose: () => void
}

export function ReceiptModal({
  transaction,
  isOpen,
  onClose,
}: ReceiptModalProps) {
  const [printFormat, setPrintFormat] = useState<"80mm" | "58mm" | "A4">("80mm")

  if (!transaction) return null

  const handlePrint = () => {
    window.print()
  }

  const handleCopyText = () => {
    const textSlip = `
========================================
           MEDIPHARM BD
   Model Pharmacy - DGDA Lic: DA-7842
   House 42, Road 7, Dhanmondi, Dhaka
   Hotline: +880 1711-009999
========================================
Invoice: ${transaction.invoiceNumber}
Date: ${formatDateTime(transaction.timestamp)}
Cashier: ${transaction.cashierName}
Customer: ${transaction.customerName} (${transaction.customerPhone || "N/A"})
${transaction.doctorName ? `Doctor: ${transaction.doctorName} (BMDC: ${transaction.bmdcNumber || "N/A"})` : ""}
----------------------------------------
ITEM              QTY    PRICE    TOTAL
----------------------------------------
${transaction.items
  .map(
    (it) =>
      `${it.medicine.brandName} (${it.unitType})\n   Batch: ${it.selectedBatchNumber} | ${it.dosageInstruction || ""}\n   ${it.quantity} x ৳${it.unitPrice.toFixed(2)} = ৳${it.totalPrice.toFixed(2)}`
  )
  .join("\n")}
----------------------------------------
Subtotal:                    ${formatBDT(transaction.subtotal)}
Discount:                   -${formatBDT(transaction.discountTotal)}
VAT (0% - 5%):               ${formatBDT(transaction.vatTotal)}
========================================
GRAND TOTAL:                 ${formatBDT(transaction.grandTotal)}
PAID AMOUNT:                 ${formatBDT(transaction.paidAmount)}
CHANGE RETURN:               ${formatBDT(transaction.changeDue)}
${transaction.dueAmount > 0 ? `DUE ADDED (BAKI):            ${formatBDT(transaction.dueAmount)}` : ""}
========================================
Payment: ${transaction.payments.map((p) => p.method.toUpperCase()).join(", ")}
Thank you for choosing MediPharm BD!
Keep out of reach of children.
========================================
    `.trim()

    navigator.clipboard.writeText(textSlip)
    toast.success("Receipt text copied to clipboard")
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl">
        <DialogHeader className="no-print">
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="flex items-center gap-2 text-base font-bold text-foreground">
                <FileText className="h-5 w-5 text-primary" />
                Invoice & Thermal Receipt
              </DialogTitle>
              <DialogDescription className="text-xs">
                DGDA compliant invoice generated for #{transaction.invoiceNumber}
              </DialogDescription>
            </div>

            {/* FORMAT TOGGLE */}
            <div className="flex items-center gap-1 rounded-lg border border-border bg-muted p-0.5 text-xs">
              {(["80mm", "58mm", "A4"] as const).map((fmt) => (
                <button
                  key={fmt}
                  onClick={() => setPrintFormat(fmt)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition-all ${
                    printFormat === fmt
                      ? "bg-card text-foreground shadow-xs font-semibold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {fmt} Slip
                </button>
              ))}
            </div>
          </div>
        </DialogHeader>

        {/* PRINTABLE RECEIPT CONTAINER */}
        <div className="max-h-[65vh] overflow-y-auto rounded-xl border border-border bg-card p-4 text-xs shadow-inner">
          <div
            id="printable-receipt"
            className={`mx-auto bg-white text-black font-mono transition-all ${
              printFormat === "80mm"
                ? "max-w-[320px] p-2 text-[11px]"
                : printFormat === "58mm"
                ? "max-w-[240px] p-1.5 text-[9px]"
                : "max-w-full p-6 text-xs"
            }`}
          >
            {/* HEADER */}
            <div className="text-center pb-2 border-b border-dashed border-gray-400">
              <div className="flex items-center justify-center gap-1 font-bold text-sm text-black">
                <Pill className="h-4 w-4" />
                MEDIPHARM BD
              </div>
              <p className="text-[10px] font-semibold text-gray-700">
                Model Pharmacy • DGDA Lic: DA-7842
              </p>
              <p className="text-[9px] text-gray-600">
                PCB Reg: 1409/A • VAT BIN: 004829103-0101
              </p>
              <p className="text-[9px] text-gray-600">
                House 42, Road 7, Dhanmondi, Dhaka-1205
              </p>
              <p className="text-[9px] text-gray-600">Hotline: +880 1711-009999</p>
            </div>

            {/* INVOICE & CUSTOMER INFO */}
            <div className="py-2 border-b border-dashed border-gray-400 space-y-0.5 text-[10px]">
              <div className="flex justify-between">
                <span>Invoice: <strong>{transaction.invoiceNumber}</strong></span>
                <span>{transaction.timestamp.split("T")[0]}</span>
              </div>
              <div className="flex justify-between">
                <span>Time: {transaction.timestamp.split("T")[1].slice(0, 5)}</span>
                <span>Cashier: {transaction.cashierName.split(" ")[0]}</span>
              </div>
              <div className="flex justify-between">
                <span>Customer: {transaction.customerName}</span>
                <span>{transaction.customerPhone || ""}</span>
              </div>
              {transaction.doctorName && (
                <div className="text-[9px] text-gray-800">
                  Doctor: {transaction.doctorName} {transaction.bmdcNumber ? `(${transaction.bmdcNumber})` : ""}
                </div>
              )}
            </div>

            {/* ITEM TABLE */}
            <div className="py-2 border-b border-dashed border-gray-400">
              <div className="flex justify-between font-bold border-b border-gray-300 pb-1 text-[10px]">
                <span className="w-1/2">Item/Batch</span>
                <span className="w-1/4 text-center">Qty</span>
                <span className="w-1/4 text-right">Price</span>
              </div>

              <div className="space-y-1.5 pt-1.5">
                {transaction.items.map((it) => (
                  <div key={it.cartItemId} className="space-y-0.5">
                    <div className="flex justify-between font-semibold">
                      <span className="w-1/2 truncate">{it.medicine.brandName}</span>
                      <span className="w-1/4 text-center">
                        {it.quantity} {it.unitType}
                      </span>
                      <span className="w-1/4 text-right font-bold">
                        {formatBDT(it.totalPrice)}
                      </span>
                    </div>

                    <div className="text-[9px] text-gray-600 flex justify-between">
                      <span>Batch: #{it.selectedBatchNumber}</span>
                      <span>Rate: ৳{it.unitPrice.toFixed(2)}</span>
                    </div>

                    {it.dosageInstruction && (
                      <div className="text-[9px] font-semibold text-emerald-800 bg-emerald-50 px-1 rounded">
                        👉 নির্দেশ: {it.dosageInstruction}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* TOTALS */}
            <div className="py-2 border-b border-dashed border-gray-400 space-y-1 text-[10px]">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>{formatBDT(transaction.subtotal)}</span>
              </div>
              {transaction.discountTotal > 0 && (
                <div className="flex justify-between text-rose-700">
                  <span>Discount:</span>
                  <span>-{formatBDT(transaction.discountTotal)}</span>
                </div>
              )}
              {transaction.vatTotal > 0 && (
                <div className="flex justify-between">
                  <span>VAT:</span>
                  <span>{formatBDT(transaction.vatTotal)}</span>
                </div>
              )}
              <div className="flex justify-between font-extrabold text-xs pt-1 border-t border-gray-300">
                <span>NET PAYABLE:</span>
                <span>{formatBDT(transaction.grandTotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Paid ({transaction.payments.map((p) => p.method).join(", ")}):</span>
                <span>{formatBDT(transaction.paidAmount)}</span>
              </div>
              <div className="flex justify-between">
                <span>Change Return:</span>
                <span>{formatBDT(transaction.changeDue)}</span>
              </div>
              {transaction.dueAmount > 0 && (
                <div className="flex justify-between font-bold text-red-700">
                  <span>Due Balance (বাকির খাতা):</span>
                  <span>{formatBDT(transaction.dueAmount)}</span>
                </div>
              )}
            </div>

            {/* FOOTER & BARCODE */}
            <div className="text-center pt-2 space-y-1">
              <p className="text-[9px] font-semibold">
                * Goods once sold cannot be returned without receipt *
              </p>
              <p className="text-[8px] text-gray-600">
                Antibiotics course must be completed as prescribed by the doctor.
              </p>
              <div className="flex justify-center pt-1 font-mono text-[10px] tracking-widest">
                ||| | ||||| || |||| ||| ||||
              </div>
              <p className="text-[8px] text-gray-500 font-mono">
                {transaction.invoiceNumber}
              </p>
            </div>
          </div>
        </div>

        {/* BOTTOM ACTION BAR */}
        <div className="no-print flex items-center justify-between border-t border-border pt-3">
          <Button variant="outline" size="sm" onClick={handleCopyText} className="h-8 text-xs">
            <Copy className="mr-1.5 h-3.5 w-3.5" />
            Copy Text Slip
          </Button>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={onClose} className="h-8 text-xs">
              Close
            </Button>
            <Button
              size="sm"
              onClick={handlePrint}
              className="h-8 bg-primary px-4 text-xs font-bold text-primary-foreground hover:bg-primary/90"
            >
              <Printer className="mr-1.5 h-3.5 w-3.5" />
              Print Receipt (Ctrl+P)
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
