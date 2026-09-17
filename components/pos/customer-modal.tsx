"use client"

import React, { useState } from "react"
import { usePharmacy } from "@/lib/store"
import { CustomerAccount } from "@/lib/types"
import { formatBDT } from "@/lib/utils"
import { Check, Plus, Search, UserCheck, UserPlus, Users, Wallet } from "lucide-react"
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
import { Badge } from "@/components/ui/badge"

interface CustomerModalProps {
  isOpen: boolean
  onClose: () => void
  onSelectCustomer: (customer: CustomerAccount | null) => void
  selectedCustomer: CustomerAccount | null
}

export function CustomerModal({
  isOpen,
  onClose,
  onSelectCustomer,
  selectedCustomer,
}: CustomerModalProps) {
  const { customers, addCustomer } = usePharmacy()
  const [searchQuery, setSearchQuery] = useState("")
  const [isCreating, setIsCreating] = useState(false)

  // New customer form state
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [address, setAddress] = useState("")
  const [creditLimit, setCreditLimit] = useState("3000")

  const filteredCustomers = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.phone.includes(searchQuery)
  )

  const handleCreateCustomer = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !phone.trim()) return

    const newCust = addCustomer({
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim() || "Dhaka, Bangladesh",
      creditLimit: Number(creditLimit) || 3000,
      chronicConditions: [],
    })

    onSelectCustomer(newCust)
    setIsCreating(false)
    setName("")
    setPhone("")
    setAddress("")
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="flex items-center gap-2 text-base font-bold">
                <Users className="h-5 w-5 text-primary" />
                Customer Account / বাকির খাতা
              </DialogTitle>
              <DialogDescription className="text-xs">
                Select an existing patient profile or create a new credit account.
              </DialogDescription>
            </div>
            <Button
              size="sm"
              variant={isCreating ? "secondary" : "outline"}
              onClick={() => setIsCreating(!isCreating)}
              className="h-8 text-xs font-semibold"
            >
              {isCreating ? "Browse List" : "+ New Customer"}
            </Button>
          </div>
        </DialogHeader>

        {isCreating ? (
          <form onSubmit={handleCreateCustomer} className="mt-2 space-y-3 text-xs">
            <div className="space-y-1">
              <Label className="text-xs font-semibold">Customer Full Name *</Label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Mohammad Rafiqul Islam"
                required
                className="h-9 text-xs"
              />
            </div>

            <div className="space-y-1">
              <Label className="text-xs font-semibold">Mobile Number *</Label>
              <Input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 01712-345678"
                required
                className="h-9 text-xs"
              />
            </div>

            <div className="space-y-1">
              <Label className="text-xs font-semibold">Address / Area</Label>
              <Input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="e.g. Dhanmondi Road 7, Dhaka"
                className="h-9 text-xs"
              />
            </div>

            <div className="space-y-1">
              <Label className="text-xs font-semibold">
                Approved Credit Limit (৳ বাকির লিমিট)
              </Label>
              <Input
                type="number"
                value={creditLimit}
                onChange={(e) => setCreditLimit(e.target.value)}
                placeholder="3000"
                className="h-9 text-xs"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setIsCreating(false)}
                className="h-8 text-xs"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                size="sm"
                className="h-8 bg-primary text-xs font-semibold text-primary-foreground hover:bg-primary/90"
              >
                Save & Attach to Sale
              </Button>
            </div>
          </form>
        ) : (
          <div className="mt-2 space-y-3 text-xs">
            {/* Search */}
            <div className="relative">
              <Search className="absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name or mobile number (017...)"
                className="h-9 pl-8 text-xs"
                autoFocus
              />
            </div>

            {/* Quick Walk-In Button */}
            <div className="flex items-center justify-between rounded-lg border border-border bg-muted/40 p-2">
              <div>
                <span className="font-semibold text-foreground block">Walk-In Patient (No Account)</span>
                <span className="text-[10px] text-muted-foreground">Standard cash counter sale</span>
              </div>
              <Button
                size="sm"
                variant={!selectedCustomer ? "default" : "outline"}
                onClick={() => {
                  onSelectCustomer(null)
                  onClose()
                }}
                className="h-7 text-xs font-semibold"
              >
                {!selectedCustomer ? "Selected" : "Select Walk-In"}
              </Button>
            </div>

            {/* Customer List */}
            <div className="max-h-60 space-y-1.5 overflow-y-auto pr-1">
              {filteredCustomers.map((cust) => {
                const isSelected = selectedCustomer?.id === cust.id
                const hasDue = cust.currentDue > 0

                return (
                  <div
                    key={cust.id}
                    className={`flex items-center justify-between rounded-xl border p-2.5 transition-all ${
                      isSelected
                        ? "border-primary bg-primary/5 ring-1 ring-primary"
                        : "border-border bg-card hover:border-primary/40"
                    }`}
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-foreground">{cust.name}</span>
                        {hasDue ? (
                          <Badge variant="destructive" className="text-[10px]">
                            Due: {formatBDT(cust.currentDue)}
                          </Badge>
                        ) : (
                          <Badge variant="secondary" className="text-[10px] text-emerald-600">
                            Clear Due
                          </Badge>
                        )}
                      </div>

                      <div className="text-[11px] text-muted-foreground">
                        Phone: <strong className="text-foreground">{cust.phone}</strong> • Limit:{" "}
                        {formatBDT(cust.creditLimit)}
                      </div>

                      {cust.chronicConditions && cust.chronicConditions.length > 0 && (
                        <div className="flex items-center gap-1 pt-0.5">
                          {cust.chronicConditions.map((c) => (
                            <span
                              key={c}
                              className="rounded bg-muted px-1.5 py-0.2 text-[9px] text-muted-foreground"
                            >
                              {c}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <Button
                      size="sm"
                      variant={isSelected ? "default" : "outline"}
                      onClick={() => {
                        onSelectCustomer(cust)
                        onClose()
                      }}
                      className="h-7 text-xs font-semibold"
                    >
                      {isSelected ? <Check className="h-3.5 w-3.5" /> : "Select"}
                    </Button>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
