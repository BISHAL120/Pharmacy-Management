"use client"

import React, { useState } from "react"
import { usePharmacy } from "@/lib/store"
import { Supplier } from "@/lib/types"
import { formatBDT } from "@/lib/utils"
import {
  Building2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Plus,
  Search,
  Star,
  Truck,
  User,
  Wallet,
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

export function SupplierList() {
  const { suppliers, addSupplier } = usePharmacy()
  const [searchQuery, setSearchQuery] = useState("")
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)

  // New Supplier form
  const [companyName, setCompanyName] = useState("")
  const [representativeName, setRepresentativeName] = useState("")
  const [contactPhone, setContactPhone] = useState("")
  const [email, setEmail] = useState("")
  const [address, setAddress] = useState("")

  const filteredSuppliers = suppliers.filter(
    (s) =>
      s.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.representativeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.contactPhone.includes(searchQuery)
  )

  const handleAddSupplierSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!companyName.trim() || !contactPhone.trim()) return

    addSupplier({
      companyName: companyName.trim(),
      representativeName: representativeName.trim() || "Territory Officer",
      contactPhone: contactPhone.trim(),
      email: email.trim() || "orders@pharma.com",
      address: address.trim() || "Dhaka, Bangladesh",
      leadTimeDays: 2,
      rating: 4.8,
    })

    setIsAddModalOpen(false)
    setCompanyName("")
    setRepresentativeName("")
    setContactPhone("")
    setEmail("")
    setAddress("")
  }

  const totalPayable = suppliers.reduce((sum, s) => sum + s.totalPayable, 0)

  return (
    <div className="space-y-4">
      {/* 1. TOP HEADER */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-foreground">
              Pharmaceutical Suppliers &amp; Depots
            </h2>
            <Badge variant="outline" className="border-primary text-primary text-xs">
              {suppliers.length} Depots
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">
            Directory of authorized distributors, medical representatives (MR), and accounts payable.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-xl border border-border bg-card px-3.5 py-2 shadow-xs">
            <span className="text-[10px] text-muted-foreground block font-medium">
              Total Payables (কোম্পানির দেনা)
            </span>
            <span className="font-mono text-base font-extrabold text-foreground">
              {formatBDT(totalPayable)}
            </span>
          </div>

          <Button
            onClick={() => setIsAddModalOpen(true)}
            className="h-9 bg-primary text-xs font-bold text-primary-foreground shadow-md hover:bg-primary/90"
          >
            <Plus className="mr-1.5 h-4 w-4" />
            + Register Supplier
          </Button>
        </div>
      </div>

      {/* 2. SEARCH BAR */}
      <div className="relative max-w-sm">
        <Search className="absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search supplier, depot, or MR phone..."
          className="h-9 rounded-xl pl-8 text-xs"
        />
      </div>

      {/* 3. SUPPLIER CARDS GRID */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filteredSuppliers.map((sup) => (
          <div
            key={sup.id}
            className="flex flex-col justify-between rounded-2xl border border-border bg-card p-4 shadow-xs hover:border-primary/50 transition-all"
          >
            <div className="space-y-2 text-xs">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground text-sm">{sup.companyName}</h3>
                    <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      <span>{sup.rating} Rating</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Representative details */}
              <div className="rounded-xl bg-muted/40 p-2.5 space-y-1 text-[11px]">
                <div className="flex items-center gap-1.5 text-foreground font-semibold">
                  <User className="h-3.5 w-3.5 text-primary" />
                  <span>{sup.representativeName}</span>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Phone className="h-3.5 w-3.5 text-primary" />
                  <span className="font-mono">{sup.contactPhone}</span>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Mail className="h-3.5 w-3.5 text-primary" />
                  <span className="truncate">{sup.email}</span>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5 text-primary" />
                  <span className="line-clamp-1">{sup.address}</span>
                </div>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-border pt-2.5 text-xs">
              <div>
                <span className="text-[10px] text-muted-foreground block">Payable Balance</span>
                <span className="font-mono font-bold text-rose-600">
                  {formatBDT(sup.totalPayable)}
                </span>
              </div>

              <div className="text-right">
                <span className="text-[10px] text-muted-foreground block">Avg Delivery</span>
                <span className="font-mono font-medium text-foreground">
                  {sup.leadTimeDays} Days
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 4. REGISTER SUPPLIER MODAL */}
      {isAddModalOpen && (
        <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-base font-bold text-foreground">
                <Building2 className="h-5 w-5 text-primary" />
                Register New Pharmaceutical Supplier
              </DialogTitle>
              <DialogDescription className="text-xs">
                Add company depot and Medical Representative contact info.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleAddSupplierSubmit} className="mt-2 space-y-3 text-xs">
              <div className="space-y-1">
                <Label className="text-xs font-semibold">Company / Depot Name *</Label>
                <Input
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Popular Pharmaceuticals Depot"
                  required
                  className="h-8 text-xs"
                />
              </div>

              <div className="space-y-1">
                <Label className="text-xs font-semibold">Medical Representative (MR) Name</Label>
                <Input
                  value={representativeName}
                  onChange={(e) => setRepresentativeName(e.target.value)}
                  placeholder="e.g. Kazi Ashiqur Rahman"
                  className="h-8 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <Label className="text-xs font-semibold">Phone Number *</Label>
                  <Input
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder="01711-..."
                    required
                    className="h-8 text-xs font-mono"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs font-semibold">Email</Label>
                  <Input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="depot@pharma.com"
                    className="h-8 text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <Label className="text-xs font-semibold">Depot Address</Label>
                <Input
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Tejgaon Industrial Area, Dhaka"
                  className="h-8 text-xs"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-border">
                <Button type="button" variant="outline" size="sm" onClick={() => setIsAddModalOpen(false)} className="h-8 text-xs">
                  Cancel
                </Button>
                <Button type="submit" size="sm" className="h-8 bg-primary text-xs font-bold text-primary-foreground hover:bg-primary/90">
                  Save Supplier
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}
