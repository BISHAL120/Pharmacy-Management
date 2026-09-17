"use client"

import React, { useState, useEffect } from "react"
import { usePharmacy } from "@/lib/store"
import { CartItem, Medicine, SaleTransaction } from "@/lib/types"
import { ProductCatalog } from "./product-catalog"
import { POSCart } from "./pos-cart"
import { BatchModal } from "./batch-modal"
import { DosageModal } from "./dosage-modal"
import { CustomerModal } from "./customer-modal"
import { HoldCartModal } from "./hold-cart-modal"
import { CheckoutModal } from "./checkout-modal"
import { ReceiptModal } from "./receipt-modal"

export function POSTerminal() {
  const {
    cart,
    cartCustomer,
    setCartCustomer,
    updateCartItemBatch,
    updateCartItemDosage,
    parkActiveCart,
  } = usePharmacy()

  // Modals state
  const [activeBatchItem, setActiveBatchItem] = useState<CartItem | null>(null)
  const [activeDosageItem, setActiveDosageItem] = useState<CartItem | null>(null)
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false)
  const [isHoldModalOpen, setIsHoldModalOpen] = useState(false)
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false)
  const [activeReceiptTransaction, setActiveReceiptTransaction] =
    useState<SaleTransaction | null>(null)

  // KEYBOARD SHORTCUTS LISTENER
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      // Ignore when inside an active input unless it's a function key
      if (e.key === "F2") {
        e.preventDefault()
        if (cart.length > 0) {
          setIsCheckoutModalOpen(true)
        }
      } else if (e.key === "F3") {
        e.preventDefault()
        if (cart.length > 0) {
          parkActiveCart()
        } else {
          setIsHoldModalOpen(true)
        }
      } else if (e.key === "F4") {
        e.preventDefault()
        setIsCustomerModalOpen(true)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [cart, parkActiveCart])

  return (
    <div className="grid h-full grid-cols-1 gap-4 lg:grid-cols-12">
      {/* LEFT PANE: PRODUCT CATALOG & SEARCH (7 cols on lg, 8 cols on xl) */}
      <div className="h-full lg:col-span-7 xl:col-span-8">
        <ProductCatalog />
      </div>

      {/* RIGHT PANE: ACTIVE POS CART & CHECKOUT SUMMARY (5 cols on lg, 4 cols on xl) */}
      <div className="h-full lg:col-span-5 xl:col-span-4">
        <POSCart
          onOpenBatchModal={(item) => setActiveBatchItem(item)}
          onOpenDosageModal={(item) => setActiveDosageItem(item)}
          onOpenCustomerModal={() => setIsCustomerModalOpen(true)}
          onOpenHoldModal={() => setIsHoldModalOpen(true)}
          onOpenCheckoutModal={() => setIsCheckoutModalOpen(true)}
        />
      </div>

      {/* MODALS */}
      <BatchModal
        item={activeBatchItem}
        isOpen={!!activeBatchItem}
        onClose={() => setActiveBatchItem(null)}
        onSelectBatch={(id, batch) => updateCartItemBatch(id, batch)}
      />

      <DosageModal
        item={activeDosageItem}
        isOpen={!!activeDosageItem}
        onClose={() => setActiveDosageItem(null)}
        onSaveDosage={(id, text, days) => updateCartItemDosage(id, text, days)}
      />

      <CustomerModal
        isOpen={isCustomerModalOpen}
        onClose={() => setIsCustomerModalOpen(false)}
        selectedCustomer={cartCustomer}
        onSelectCustomer={(cust) => setCartCustomer(cust)}
      />

      <HoldCartModal
        isOpen={isHoldModalOpen}
        onClose={() => setIsHoldModalOpen(false)}
      />

      <CheckoutModal
        isOpen={isCheckoutModalOpen}
        onClose={() => setIsCheckoutModalOpen(false)}
        onCheckoutSuccess={(tx) => {
          setActiveReceiptTransaction(tx)
        }}
      />

      <ReceiptModal
        transaction={activeReceiptTransaction}
        isOpen={!!activeReceiptTransaction}
        onClose={() => setActiveReceiptTransaction(null)}
      />
    </div>
  )
}
