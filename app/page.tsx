"use client"

import React, { useState } from "react"
import { PharmacyProvider } from "@/lib/store"
import { AppHeader } from "@/components/layout/app-header"
import { AppSidebar, ActiveTab } from "@/components/layout/app-sidebar"
import { POSTerminal } from "@/components/pos/pos-terminal"
import { InventoryList } from "@/components/inventory/inventory-list"
import { DGDACenter } from "@/components/compliance/dgda-center"
import { SalesHistory } from "@/components/sales/sales-history"
import { CustomerLedger } from "@/components/sales/customer-ledger"
import { PurchaseOrders } from "@/components/procurement/purchase-orders"
import { SupplierList } from "@/components/procurement/supplier-list"
import { AnalyticsDashboard } from "@/components/reports/analytics-dashboard"
import { ShiftRegisterView } from "@/components/register/shift-register"
import { StoreSettings } from "@/components/settings/store-settings"
import { HoldCartModal } from "@/components/pos/hold-cart-modal"
import {
  Building2,
  Receipt,
  ShoppingCart,
  Truck,
  Users,
} from "lucide-react"

function DashboardContent() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("pos")
  const [salesSubTab, setSalesSubTab] = useState<"invoices" | "due">("invoices")
  const [procurementSubTab, setProcurementSubTab] = useState<"pos" | "suppliers">("pos")
  const [isHoldModalOpen, setIsHoldModalOpen] = useState(false)

  return (
    <div className="flex h-screen w-full flex-col overflow-hidden bg-background">
      {/* 1. TOP HEADER */}
      <AppHeader
        onNavigateToPOS={() => setActiveTab("pos")}
        onNavigateToRegister={() => setActiveTab("register")}
        onOpenHoldModal={() => setIsHoldModalOpen(true)}
      />

      {/* 2. MAIN BODY: SIDEBAR + CONTENT CONTAINER */}
      <div className="flex flex-1 overflow-hidden">
        {/* SIDEBAR NAVIGATION */}
        <div className="hidden md:block md:w-64 shrink-0">
          <AppSidebar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />
        </div>

        {/* MAIN WORKSPACE AREA */}
        <main className="flex-1 overflow-y-auto p-3 sm:p-4 lg:p-5">
          {/* VIEW 1: POS TERMINAL */}
          {activeTab === "pos" && (
            <div className="h-[calc(100vh-5.5rem)]">
              <POSTerminal />
            </div>
          )}

          {/* VIEW 2: INVENTORY & BATCHES */}
          {activeTab === "inventory" && <InventoryList />}

          {/* VIEW 3: DGDA COMPLIANCE HUB */}
          {activeTab === "compliance" && <DGDACenter />}

          {/* VIEW 4: SALES & CUSTOMER DUE LEDGER */}
          {activeTab === "sales" && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 border-b border-border pb-2 text-xs font-bold">
                <button
                  onClick={() => setSalesSubTab("invoices")}
                  className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 transition-all ${
                    salesSubTab === "invoices"
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <Receipt className="h-4 w-4" />
                  Sales Invoices &amp; Returns
                </button>

                <button
                  onClick={() => setSalesSubTab("due")}
                  className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 transition-all ${
                    salesSubTab === "due"
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <Users className="h-4 w-4" />
                  Customer Due Ledger (বাকির খাতা)
                </button>
              </div>

              {salesSubTab === "invoices" ? <SalesHistory /> : <CustomerLedger />}
            </div>
          )}

          {/* VIEW 5: PROCUREMENT & SUPPLIERS */}
          {activeTab === "procurement" && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 border-b border-border pb-2 text-xs font-bold">
                <button
                  onClick={() => setProcurementSubTab("pos")}
                  className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 transition-all ${
                    procurementSubTab === "pos"
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <Truck className="h-4 w-4" />
                  Purchase Orders &amp; GRN
                </button>

                <button
                  onClick={() => setProcurementSubTab("suppliers")}
                  className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 transition-all ${
                    procurementSubTab === "suppliers"
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <Building2 className="h-4 w-4" />
                  Pharmaceutical Suppliers Directory
                </button>
              </div>

              {procurementSubTab === "pos" ? <PurchaseOrders /> : <SupplierList />}
            </div>
          )}

          {/* VIEW 6: REPORTS & ANALYTICS */}
          {activeTab === "reports" && <AnalyticsDashboard />}

          {/* VIEW 7: CASHIER SHIFT REGISTER */}
          {activeTab === "register" && <ShiftRegisterView />}

          {/* VIEW 8: STORE SETTINGS */}
          {activeTab === "settings" && <StoreSettings />}
        </main>
      </div>

      {/* MOBILE BOTTOM NAVIGATION */}
      <div className="flex items-center justify-around border-t border-border bg-card py-2 text-[10px] md:hidden">
        <button
          onClick={() => setActiveTab("pos")}
          className={`flex flex-col items-center gap-0.5 ${
            activeTab === "pos" ? "text-primary font-bold" : "text-muted-foreground"
          }`}
        >
          <ShoppingCart className="h-4 w-4" />
          <span>POS</span>
        </button>
        <button
          onClick={() => setActiveTab("inventory")}
          className={`flex flex-col items-center gap-0.5 ${
            activeTab === "inventory" ? "text-primary font-bold" : "text-muted-foreground"
          }`}
        >
          <Receipt className="h-4 w-4" />
          <span>Inventory</span>
        </button>
        <button
          onClick={() => setActiveTab("sales")}
          className={`flex flex-col items-center gap-0.5 ${
            activeTab === "sales" ? "text-primary font-bold" : "text-muted-foreground"
          }`}
        >
          <Users className="h-4 w-4" />
          <span>Due</span>
        </button>
        <button
          onClick={() => setActiveTab("reports")}
          className={`flex flex-col items-center gap-0.5 ${
            activeTab === "reports" ? "text-primary font-bold" : "text-muted-foreground"
          }`}
        >
          <Building2 className="h-4 w-4" />
          <span>Reports</span>
        </button>
      </div>

      {/* GLOBAL MODALS */}
      <HoldCartModal
        isOpen={isHoldModalOpen}
        onClose={() => setIsHoldModalOpen(false)}
      />
    </div>
  )
}

export default function Page() {
  return (
    <PharmacyProvider>
      <DashboardContent />
    </PharmacyProvider>
  )
}
