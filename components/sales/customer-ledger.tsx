"use client"

import React, { useState } from "react"
import { usePharmacy } from "@/lib/store"
import { CustomerAccount } from "@/lib/types"
import { formatBDT, formatDate } from "@/lib/utils"
import { DuePaymentModal } from "./due-payment-modal"
import {
  AlertCircle,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  HeartPulse,
  Phone,
  Plus,
  Receipt,
  Search,
  User,
  Users,
  Wallet,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

export function CustomerLedger() {
  const { customers, salesHistory } = usePharmacy()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>(customers[0]?.id || "")
  const [selectedCustomerForDueModal, setSelectedCustomerForDueModal] =
    useState<CustomerAccount | null>(null)

  const filteredCustomers = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.phone.includes(searchQuery)
  )

  const activeCustomer =
    customers.find((c) => c.id === selectedCustomerId) || customers[0]

  // Purchases for active customer
  const customerInvoices = salesHistory.filter(
    (s) => s.customerId === activeCustomer?.id
  )

  // Total summary
  const totalCustomerDue = customers.reduce((sum, c) => sum + c.currentDue, 0)
  const totalDueCustomersCount = customers.filter((c) => c.currentDue > 0).length

  return (
    <div className="space-y-4">
      {/* 1. TOP HEADER & METRIC SUMMARY */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-foreground">
              Customer Due Ledger (বাকির খাতা)
            </h2>
            <Badge variant="outline" className="border-primary text-primary text-xs">
              {customers.length} Accounts
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">
            Track customer credit limits, outstanding balances, loyalty points, and chronic illness refills.
          </p>
        </div>

        {/* Global Due Stats */}
        <div className="flex items-center gap-3">
          <div className="rounded-xl border border-rose-200 bg-rose-50/80 px-3.5 py-2 text-rose-950 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-200 shadow-xs">
            <span className="text-[10px] text-muted-foreground block font-medium">
              Total Outstanding Due ({totalDueCustomersCount} Patients)
            </span>
            <span className="font-mono text-base font-extrabold text-rose-600">
              {formatBDT(totalCustomerDue)}
            </span>
          </div>
        </div>
      </div>

      {/* 2. DUAL COLUMN LAYOUT: CUSTOMER DIRECTORY (LEFT) & DETAILED TIMELINE (RIGHT) */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* LEFT COLUMN: CUSTOMER LIST (4 cols) */}
        <div className="space-y-3 lg:col-span-4">
          <div className="relative">
            <Search className="absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name or mobile (017...)"
              className="h-9 rounded-xl pl-8 text-xs"
            />
          </div>

          <div className="max-h-[68vh] space-y-2 overflow-y-auto pr-1">
            {filteredCustomers.map((cust) => {
              const isSelected = activeCustomer?.id === cust.id
              const hasDue = cust.currentDue > 0

              return (
                <div
                  key={cust.id}
                  onClick={() => setSelectedCustomerId(cust.id)}
                  className={`cursor-pointer rounded-xl border p-3 transition-all ${
                    isSelected
                      ? "border-primary bg-primary/5 ring-1 ring-primary shadow-sm"
                      : "border-border bg-card hover:border-primary/40"
                  }`}
                >
                  <div className="flex items-start justify-between gap-1">
                    <div>
                      <div className="font-bold text-foreground text-sm">{cust.name}</div>
                      <div className="text-[11px] text-muted-foreground flex items-center gap-1 mt-0.5">
                        <Phone className="h-3 w-3" />
                        {cust.phone}
                      </div>
                    </div>

                    {hasDue ? (
                      <Badge variant="destructive" className="text-[10px] font-bold">
                        Due: {formatBDT(cust.currentDue)}
                      </Badge>
                    ) : (
                      <Badge variant="secondary" className="text-[10px] text-emerald-600 font-semibold">
                        Clear
                      </Badge>
                    )}
                  </div>

                  <div className="mt-2 flex items-center justify-between text-[10px] text-muted-foreground border-t border-border/50 pt-1.5">
                    <span>Spent: {formatBDT(cust.totalPurchases)}</span>
                    <span className="flex items-center gap-1 text-primary font-semibold">
                      <Award className="h-3 w-3" /> {cust.loyaltyPoints} Pts
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* RIGHT COLUMN: CUSTOMER PROFILE & INVOICE TIMELINE (8 cols) */}
        {activeCustomer ? (
          <div className="space-y-4 lg:col-span-8">
            {/* PROFILE CARD */}
            <div className="rounded-2xl border border-border bg-card p-4 shadow-xs">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold text-foreground">{activeCustomer.name}</h3>
                    <Badge variant="outline" className="text-xs">
                      ID: #{activeCustomer.id}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {activeCustomer.address} • Mobile:{" "}
                    <strong className="text-foreground font-mono">{activeCustomer.phone}</strong>
                  </p>
                </div>

                {/* Settle Due Button */}
                {activeCustomer.currentDue > 0 && (
                  <Button
                    onClick={() => setSelectedCustomerForDueModal(activeCustomer)}
                    className="h-9 bg-primary text-xs font-bold text-primary-foreground shadow-md hover:bg-primary/90"
                  >
                    <Wallet className="mr-1.5 h-4 w-4" />
                    Receive Due Payment (বাকি জমা)
                  </Button>
                )}
              </div>

              {/* METRIC CHIPS */}
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 border-t border-border pt-3 text-xs">
                <div className="rounded-lg bg-muted/50 p-2">
                  <span className="text-[10px] text-muted-foreground block">Current Due</span>
                  <span
                    className={`font-mono text-base font-extrabold ${
                      activeCustomer.currentDue > 0 ? "text-rose-600" : "text-emerald-600"
                    }`}
                  >
                    {formatBDT(activeCustomer.currentDue)}
                  </span>
                </div>

                <div className="rounded-lg bg-muted/50 p-2">
                  <span className="text-[10px] text-muted-foreground block">Credit Limit</span>
                  <span className="font-mono text-base font-bold text-foreground">
                    {formatBDT(activeCustomer.creditLimit)}
                  </span>
                </div>

                <div className="rounded-lg bg-muted/50 p-2">
                  <span className="text-[10px] text-muted-foreground block">Total Lifetime Spent</span>
                  <span className="font-mono text-base font-bold text-foreground">
                    {formatBDT(activeCustomer.totalPurchases)}
                  </span>
                </div>

                <div className="rounded-lg bg-muted/50 p-2">
                  <span className="text-[10px] text-muted-foreground block">Loyalty Points</span>
                  <span className="font-mono text-base font-bold text-primary">
                    {activeCustomer.loyaltyPoints} Pts
                  </span>
                </div>
              </div>

              {/* CHRONIC ILLNESS & REFILL REMINDER */}
              {activeCustomer.chronicConditions && activeCustomer.chronicConditions.length > 0 && (
                <div className="mt-3 flex items-center justify-between rounded-xl bg-amber-50/80 p-2.5 text-amber-950 dark:bg-amber-950/40 dark:text-amber-200 text-xs">
                  <div className="flex items-center gap-2">
                    <HeartPulse className="h-4 w-4 text-amber-600" />
                    <div>
                      <span className="font-bold">Chronic Care Patient: </span>
                      <span>{activeCustomer.chronicConditions.join(", ")}</span>
                    </div>
                  </div>
                  <Badge className="bg-amber-600 text-white text-[10px]">
                    Refill Reminder Active
                  </Badge>
                </div>
              )}
            </div>

            {/* TRANSACTION HISTORY TABLE */}
            <div className="rounded-2xl border border-border bg-card shadow-xs overflow-hidden">
              <div className="border-b border-border bg-muted/40 px-4 py-2.5 font-bold text-xs text-foreground flex items-center justify-between">
                <span>Purchase &amp; Invoicing History ({customerInvoices.length} Orders)</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-border bg-muted/30 text-[10px] font-semibold text-muted-foreground uppercase">
                    <tr>
                      <th className="px-4 py-2.5">Invoice #</th>
                      <th className="px-4 py-2.5">Date &amp; Time</th>
                      <th className="px-4 py-2.5">Items Summary</th>
                      <th className="px-4 py-2.5 text-right">Grand Total</th>
                      <th className="px-4 py-2.5 text-right">Paid</th>
                      <th className="px-4 py-2.5 text-right">Due Added</th>
                      <th className="px-4 py-2.5 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {customerInvoices.map((inv) => (
                      <tr key={inv.id} className="hover:bg-muted/30">
                        <td className="px-4 py-2.5 font-mono font-bold text-foreground">
                          {inv.invoiceNumber}
                        </td>
                        <td className="px-4 py-2.5 text-muted-foreground">
                          {formatDate(inv.timestamp)}
                        </td>
                        <td className="px-4 py-2.5 text-muted-foreground line-clamp-1">
                          {inv.items.map((i) => i.medicine.brandName).join(", ")}
                        </td>
                        <td className="px-4 py-2.5 text-right font-mono font-bold text-foreground">
                          {formatBDT(inv.grandTotal)}
                        </td>
                        <td className="px-4 py-2.5 text-right font-mono text-emerald-600">
                          {formatBDT(inv.paidAmount)}
                        </td>
                        <td className="px-4 py-2.5 text-right font-mono font-bold text-rose-600">
                          {inv.dueAmount > 0 ? formatBDT(inv.dueAmount) : "-"}
                        </td>
                        <td className="px-4 py-2.5 text-center">
                          <Badge variant="secondary" className="text-[10px]">
                            {inv.status}
                          </Badge>
                        </td>
                      </tr>
                    ))}

                    {customerInvoices.length === 0 && (
                      <tr>
                        <td colSpan={7} className="py-8 text-center text-muted-foreground">
                          No recent purchase records for this customer.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : null}
      </div>

      {/* DUE SETTLEMENT MODAL */}
      <DuePaymentModal
        customer={selectedCustomerForDueModal}
        isOpen={!!selectedCustomerForDueModal}
        onClose={() => setSelectedCustomerForDueModal(null)}
      />
    </div>
  )
}
