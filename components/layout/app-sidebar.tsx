"use client"

import React from "react"
import { usePharmacy } from "@/lib/store"
import {
  BarChart3,
  Boxes,
  FileCheck2,
  Receipt,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Truck,
  Users,
  WalletCards,
  AlertTriangle,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"

export type ActiveTab =
  | "pos"
  | "inventory"
  | "compliance"
  | "sales"
  | "procurement"
  | "reports"
  | "register"
  | "settings"

interface AppSidebarProps {
  activeTab: ActiveTab
  setActiveTab: (tab: ActiveTab) => void
  isCollapsed?: boolean
  setIsCollapsed?: (collapsed: boolean) => void
}

export function AppSidebar({
  activeTab,
  setActiveTab,
  isCollapsed = false,
}: AppSidebarProps) {
  const { cart, parkedCarts, medicines } = usePharmacy()

  // Low stock and near expiry badges
  const lowStockCount = medicines.filter((med) => {
    const totalUnits = med.batches.reduce((sum, b) => sum + (b.isQuarantined ? 0 : b.quantityUnits), 0)
    return totalUnits <= med.minStockAlert
  }).length

  const navItems = [
    {
      id: "pos" as ActiveTab,
      label: "POS Billing",
      sublabel: "Cashier Counter",
      icon: ShoppingCart,
      badge: cart.length > 0 ? `${cart.length}` : parkedCarts.length > 0 ? `P:${parkedCarts.length}` : null,
      badgeColor: cart.length > 0 ? "bg-primary text-primary-foreground" : "bg-amber-500 text-white",
    },
    {
      id: "inventory" as ActiveTab,
      label: "Inventory & Batches",
      sublabel: "FEFO & Stock Control",
      icon: Boxes,
      badge: lowStockCount > 0 ? `${lowStockCount}` : null,
      badgeColor: "bg-rose-500 text-white",
    },
    {
      id: "compliance" as ActiveTab,
      label: "DGDA Compliance",
      sublabel: "Antibiotics & Cold Chain",
      icon: ShieldCheck,
      badge: "DGDA",
      badgeColor: "bg-blue-600 text-white",
    },
    {
      id: "sales" as ActiveTab,
      label: "Sales & Due Ledger",
      sublabel: "বাকির খাতা & Invoices",
      icon: Receipt,
    },
    {
      id: "procurement" as ActiveTab,
      label: "Procurement (POs)",
      sublabel: "Suppliers & GRN",
      icon: Truck,
    },
    {
      id: "reports" as ActiveTab,
      label: "Reports & Analytics",
      sublabel: "Profit & Velocity",
      icon: BarChart3,
    },
    {
      id: "register" as ActiveTab,
      label: "Shift Register",
      sublabel: "Cash Drawer & Float",
      icon: WalletCards,
    },
    {
      id: "settings" as ActiveTab,
      label: "Store Settings",
      sublabel: "Drug License & VAT",
      icon: Settings,
    },
  ]

  return (
    <aside className="flex h-full flex-col justify-between border-r border-border bg-sidebar px-3 py-4 text-sidebar-foreground transition-all duration-200">
      {/* Top Nav List */}
      <div className="space-y-1">
        <div className="px-3 pb-2 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
          Modules & Workflows
        </div>

        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.id

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`group flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-all ${
                isActive
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                    isActive
                      ? "bg-primary-foreground/20 text-primary-foreground"
                      : "bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <div className="font-semibold leading-tight">{item.label}</div>
                  <div
                    className={`text-[11px] leading-tight ${
                      isActive ? "text-primary-foreground/80" : "text-muted-foreground"
                    }`}
                  >
                    {item.sublabel}
                  </div>
                </div>
              </div>

              {item.badge && (
                <Badge
                  variant="default"
                  className={`h-5 min-w-5 px-1.5 text-[10px] font-bold ${item.badgeColor}`}
                >
                  {item.badge}
                </Badge>
              )}
            </button>
          )
        })}
      </div>

      {/* Bottom Store Status Footer */}
      <div className="rounded-xl border border-border bg-card/60 p-3 text-xs">
        <div className="flex items-center justify-between text-foreground">
          <span className="font-semibold">Store Status</span>
          <span className="flex items-center gap-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span> Online
          </span>
        </div>
        <p className="mt-1 font-mono text-[10px] text-muted-foreground">
          v1.0.0 BD Pharma Cloud
        </p>
      </div>
    </aside>
  )
}
