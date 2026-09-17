"use client"

import React, { createContext, useContext, useState } from "react"
import {
  Medicine,
  CartItem,
  PackagingUnit,
  CustomerAccount,
  Supplier,
  SaleTransaction,
  ParkedCart,
  PurchaseOrder,
  ShiftRegister,
  AntibioticLogEntry,
  TemperatureLogEntry,
  PaymentBreakdown,
  PaymentMethodType,
  CashTransaction,
} from "./types"
import {
  MOCK_MEDICINES,
  MOCK_CUSTOMERS,
  MOCK_SUPPLIERS,
  MOCK_SALES_HISTORY,
  MOCK_SHIFT_REGISTER,
  MOCK_ANTIBIOTIC_LOGS,
  MOCK_TEMPERATURE_LOGS,
} from "./mock-data"
import { getPriceForUnit, convertToUnits, generateInvoiceNumber } from "./utils"
import { toast } from "sonner"

interface PharmacyContextType {
  // Medicines & Inventory
  medicines: Medicine[]
  addMedicine: (newMed: Omit<Medicine, "id">) => void
  updateMedicine: (id: string, updatedFields: Partial<Medicine>) => void
  adjustMedicineStock: (medicineId: string, batchNumber: string, deltaUnits: number, reason: string) => void
  quarantineBatch: (medicineId: string, batchNumber: string) => void
  
  // POS Active Cart
  cart: CartItem[]
  cartCustomer: CustomerAccount | null
  setCartCustomer: (customer: CustomerAccount | null) => void
  cartDoctor: { name: string; bmdc: string }
  setCartDoctor: (doctor: { name: string; bmdc: string }) => void
  billDiscountPercent: number
  setBillDiscountPercent: (percent: number) => void
  addToCart: (medicine: Medicine, unitType?: PackagingUnit, quantity?: number, batchNumber?: string) => void
  updateCartItemQty: (cartItemId: string, quantity: number) => void
  updateCartItemUnit: (cartItemId: string, unitType: PackagingUnit) => void
  updateCartItemBatch: (cartItemId: string, batchNumber: string) => void
  updateCartItemDosage: (cartItemId: string, dosageInstruction: string, dosageDays?: number) => void
  updateCartItemDiscount: (cartItemId: string, discountPercent: number) => void
  removeFromCart: (cartItemId: string) => void
  clearCart: () => void
  
  // Cart Summary Calculations
  cartSubtotal: number
  cartDiscountTotal: number
  cartVatTotal: number
  cartGrandTotal: number
  
  // Hold / Recall Parked Carts
  parkedCarts: ParkedCart[]
  parkActiveCart: (customLabel?: string) => void
  recallParkedCart: (parkedCartId: string) => void
  deleteParkedCart: (parkedCartId: string) => void
  
  // Checkout & Invoices
  salesHistory: SaleTransaction[]
  completeCheckout: (
    payments: PaymentBreakdown[],
    paidAmount: number,
    changeDue: number,
    notes?: string
  ) => SaleTransaction
  refundSale: (invoiceId: string, reason: string) => void
  
  // Customer Due / Bakir Khata
  customers: CustomerAccount[]
  addCustomer: (customerData: Omit<CustomerAccount, "id" | "currentDue" | "totalPurchases" | "loyaltyPoints" | "createdDate">) => CustomerAccount
  settleCustomerDue: (customerId: string, amountPaid: number, method: PaymentMethodType) => void
  
  // Suppliers & Procurement
  suppliers: Supplier[]
  addSupplier: (supplierData: Omit<Supplier, "id" | "totalPayable">) => void
  purchaseOrders: PurchaseOrder[]
  createPurchaseOrder: (supplierId: string, items: { medicineId: string; brandName: string; quantityUnits: number; unitTpPrice: number }[]) => void
  receiveGRN: (poId: string, batchNumber: string, mfgDate: string, expiryDate: string) => void
  
  // Shift Register
  shiftRegister: ShiftRegister
  addCashTransaction: (type: "in" | "out", amount: number, reason: string, category: CashTransaction["category"]) => void
  closeShift: (actualCash: number, notes?: string) => void
  openShift: (startingFloat: number, cashierName: string) => void
  
  // Compliance
  antibioticLogs: AntibioticLogEntry[]
  temperatureLogs: TemperatureLogEntry[]
  addTemperatureLog: (equipmentName: string, tempC: number, status: "Normal" | "Warning" | "Critical", notes?: string) => void
}

const PharmacyContext = createContext<PharmacyContextType | null>(null)

export function PharmacyProvider({ children }: { children: React.ReactNode }) {
  // Inventory State
  const [medicines, setMedicines] = useState<Medicine[]>(MOCK_MEDICINES)
  
  // POS Cart State
  const [cart, setCart] = useState<CartItem[]>([])
  const [cartCustomer, setCartCustomer] = useState<CustomerAccount | null>(null)
  const [cartDoctor, setCartDoctor] = useState<{ name: string; bmdc: string }>({ name: "", bmdc: "" })
  const [billDiscountPercent, setBillDiscountPercent] = useState<number>(0)
  
  // Parked Carts
  const [parkedCarts, setParkedCarts] = useState<ParkedCart[]>([])
  
  // Sales History
  const [salesHistory, setSalesHistory] = useState<SaleTransaction[]>(MOCK_SALES_HISTORY)
  
  // Customers
  const [customers, setCustomers] = useState<CustomerAccount[]>(MOCK_CUSTOMERS)
  
  // Suppliers
  const [suppliers, setSuppliers] = useState<Supplier[]>(MOCK_SUPPLIERS)
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>([])
  
  // Shift Register
  const [shiftRegister, setShiftRegister] = useState<ShiftRegister>(MOCK_SHIFT_REGISTER)
  
  // Compliance Logs
  const [antibioticLogs, setAntibioticLogs] = useState<AntibioticLogEntry[]>(MOCK_ANTIBIOTIC_LOGS)
  const [temperatureLogs, setTemperatureLogs] = useState<TemperatureLogEntry[]>(MOCK_TEMPERATURE_LOGS)

  // ==========================================
  // CART ACTIONS & CALCULATIONS
  // ==========================================

  const addToCart = (
    medicine: Medicine,
    unitType: PackagingUnit = "strip",
    quantity: number = 1,
    batchNumber?: string
  ) => {
    // Pick the FEFO batch if none provided
    const validBatches = medicine.batches.filter((b) => !b.isQuarantined && b.quantityUnits > 0)
    const selectedBatch =
      batchNumber ||
      (validBatches.length > 0
        ? validBatches.sort((a, b) => new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime())[0].batchNumber
        : medicine.batches[0]?.batchNumber || "DEFAULT")

    const existingIndex = cart.findIndex(
      (item) =>
        item.medicine.id === medicine.id &&
        item.unitType === unitType &&
        item.selectedBatchNumber === selectedBatch
    )

    const unitPrice = getPriceForUnit(medicine, unitType)

    if (existingIndex > -1) {
      const updatedCart = [...cart]
      const item = updatedCart[existingIndex]
      const newQty = item.quantity + quantity
      const sub = newQty * item.unitPrice
      const disc = (sub * item.discountPercent) / 100
      item.quantity = newQty
      item.totalPrice = sub - disc
      setCart(updatedCart)
      toast.info(`Updated ${medicine.brandName} quantity to ${newQty} ${unitType}s`)
    } else {
      const sub = quantity * unitPrice
      const newItem: CartItem = {
        cartItemId: `cart-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
        medicine,
        selectedBatchNumber: selectedBatch,
        unitType,
        quantity,
        unitPrice,
        discountPercent: 0,
        discountAmount: 0,
        totalPrice: sub,
      }
      setCart((prev) => [newItem, ...prev])
      toast.success(`Added ${medicine.brandName} (${unitType}) to cart`)
    }
  }

  const updateCartItemQty = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId)
      return
    }
    setCart((prev) =>
      prev.map((item) => {
        if (item.cartItemId !== cartItemId) return item
        const sub = quantity * item.unitPrice
        const disc = (sub * item.discountPercent) / 100
        return {
          ...item,
          quantity,
          discountAmount: disc,
          totalPrice: sub - disc,
        }
      })
    )
  }

  const updateCartItemUnit = (cartItemId: string, unitType: PackagingUnit) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.cartItemId !== cartItemId) return item
        const newUnitPrice = getPriceForUnit(item.medicine, unitType)
        const sub = item.quantity * newUnitPrice
        const disc = (sub * item.discountPercent) / 100
        return {
          ...item,
          unitType,
          unitPrice: newUnitPrice,
          discountAmount: disc,
          totalPrice: sub - disc,
        }
      })
    )
  }

  const updateCartItemBatch = (cartItemId: string, batchNumber: string) => {
    setCart((prev) =>
      prev.map((item) => (item.cartItemId === cartItemId ? { ...item, selectedBatchNumber: batchNumber } : item))
    )
    toast.success("Batch updated")
  }

  const updateCartItemDosage = (cartItemId: string, dosageInstruction: string, dosageDays?: number) => {
    setCart((prev) =>
      prev.map((item) =>
        item.cartItemId === cartItemId ? { ...item, dosageInstruction, dosageDays } : item
      )
    )
    toast.success("Dosage instruction saved")
  }

  const updateCartItemDiscount = (cartItemId: string, discountPercent: number) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.cartItemId !== cartItemId) return item
        const sub = item.quantity * item.unitPrice
        const disc = (sub * discountPercent) / 100
        return {
          ...item,
          discountPercent,
          discountAmount: disc,
          totalPrice: sub - disc,
        }
      })
    )
  }

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId))
    toast.info("Item removed from cart")
  }

  const clearCart = () => {
    setCart([])
    setCartCustomer(null)
    setCartDoctor({ name: "", bmdc: "" })
    setBillDiscountPercent(0)
  }

  // Cart summary calculations
  const cartSubtotal = cart.reduce((acc, item) => acc + item.quantity * item.unitPrice, 0)
  const itemDiscounts = cart.reduce((acc, item) => acc + item.discountAmount, 0)
  const billDiscount = ((cartSubtotal - itemDiscounts) * billDiscountPercent) / 100
  const cartDiscountTotal = itemDiscounts + billDiscount
  const cartVatTotal = cart.reduce((acc, item) => {
    const itemNet = item.totalPrice
    return acc + (itemNet * item.medicine.vatPercent) / 100
  }, 0)
  const cartGrandTotal = Math.max(0, cartSubtotal - cartDiscountTotal + cartVatTotal)

  // ==========================================
  // PARK / HOLD CARTS
  // ==========================================

  const parkActiveCart = (customLabel?: string) => {
    if (cart.length === 0) {
      toast.error("Cannot hold an empty cart")
      return
    }
    const newParked: ParkedCart = {
      id: `parked-${Date.now()}`,
      label:
        customLabel ||
        (cartCustomer ? `${cartCustomer.name} (${cart.length} items)` : `Bill #${parkedCarts.length + 1} (${cart.length} items)`),
      createdAt: new Date().toISOString(),
      items: [...cart],
      customerId: cartCustomer?.id,
      customerName: cartCustomer?.name,
      doctorName: cartDoctor.name,
    }
    setParkedCarts((prev) => [newParked, ...prev])
    clearCart()
    toast.success("Bill parked successfully. You can now serve the next customer.")
  }

  const recallParkedCart = (parkedCartId: string) => {
    const target = parkedCarts.find((p) => p.id === parkedCartId)
    if (!target) return
    
    // If current cart has items, ask to park or replace
    setCart(target.items)
    if (target.customerId) {
      const cust = customers.find((c) => c.id === target.customerId)
      if (cust) setCartCustomer(cust)
    }
    if (target.doctorName) {
      setCartDoctor({ name: target.doctorName, bmdc: "" })
    }
    setParkedCarts((prev) => prev.filter((p) => p.id !== parkedCartId))
    toast.success(`Resumed parked bill: ${target.label}`)
  }

  const deleteParkedCart = (parkedCartId: string) => {
    setParkedCarts((prev) => prev.filter((p) => p.id !== parkedCartId))
    toast.info("Parked bill discarded")
  }

  // ==========================================
  // CHECKOUT & INVENTORY DEDUCTION
  // ==========================================

  const completeCheckout = (
    payments: PaymentBreakdown[],
    paidAmount: number,
    changeDue: number,
    notes?: string
  ): SaleTransaction => {
    const invoiceNumber = generateInvoiceNumber()
    const now = new Date().toISOString()

    const dueAmount = payments.find((p) => p.method === "due")?.amount || 0
    const cashAmount = payments.find((p) => p.method === "cash")?.amount || 0
    const mfsAmount = payments
      .filter((p) => ["bkash", "nagad", "rocket"].includes(p.method))
      .reduce((a, b) => a + b.amount, 0)
    const cardAmount = payments.find((p) => p.method === "card")?.amount || 0

    const transaction: SaleTransaction = {
      id: `sale-${Date.now()}`,
      invoiceNumber,
      timestamp: now,
      cashierName: shiftRegister.cashierName || "Md. Tanmoy (Pharmacist)",
      customerId: cartCustomer?.id,
      customerName: cartCustomer?.name || "Walk-in Patient",
      customerPhone: cartCustomer?.phone,
      doctorName: cartDoctor.name || undefined,
      bmdcNumber: cartDoctor.bmdc || undefined,
      items: [...cart],
      subtotal: cartSubtotal,
      discountTotal: cartDiscountTotal,
      vatTotal: cartVatTotal,
      grandTotal: cartGrandTotal,
      paidAmount,
      changeDue,
      dueAmount,
      payments,
      status: "Completed",
      notes,
    }

    // 1. Deduct Stock from Batches
    setMedicines((prevMeds) =>
      prevMeds.map((med) => {
        const soldItems = cart.filter((ci) => ci.medicine.id === med.id)
        if (soldItems.length === 0) return med

        const updatedBatches = med.batches.map((batch) => {
          let batchQty = batch.quantityUnits
          soldItems.forEach((item) => {
            if (item.selectedBatchNumber === batch.batchNumber) {
              const unitsToDeduct = convertToUnits(
                item.quantity,
                item.unitType,
                med.stripsPerBox,
                med.unitsPerStrip
              )
              batchQty = Math.max(0, batchQty - unitsToDeduct)
            }
          })
          return { ...batch, quantityUnits: batchQty }
        })

        return { ...med, batches: updatedBatches }
      })
    )

    // 2. If Customer had due or purchased, update customer ledger
    if (cartCustomer) {
      setCustomers((prevCusts) =>
        prevCusts.map((c) => {
          if (c.id !== cartCustomer.id) return c
          const loyaltyGain = Math.floor(cartGrandTotal / 50)
          return {
            ...c,
            currentDue: c.currentDue + dueAmount,
            totalPurchases: c.totalPurchases + cartGrandTotal,
            loyaltyPoints: c.loyaltyPoints + loyaltyGain,
          }
        })
      )
    }

    // 3. Update Shift Register Sales Totals
    setShiftRegister((prevShift) => {
      const netCashFromSale = Math.max(0, cashAmount - changeDue)
      return {
        ...prevShift,
        cashSales: prevShift.cashSales + netCashFromSale,
        mfsSales: prevShift.mfsSales + mfsAmount,
        cardSales: prevShift.cardSales + cardAmount,
        dueSales: prevShift.dueSales + dueAmount,
        expectedCash: prevShift.expectedCash + netCashFromSale,
      }
    })

    // 4. Log Antibiotics to DGDA Register if any item is Antibiotic
    cart.forEach((ci) => {
      if (ci.medicine.dgdaCategory === "Antibiotic") {
        const antibioticEntry: AntibioticLogEntry = {
          id: `ab-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
          invoiceNumber,
          date: now.split("T")[0],
          patientName: cartCustomer?.name || "Walk-in Patient",
          patientAge: 35,
          patientPhone: cartCustomer?.phone || "N/A",
          doctorName: cartDoctor.name || "Attending Physician",
          bmdcNumber: cartDoctor.bmdc || "BMDC-Pending",
          medicineName: ci.medicine.brandName,
          genericName: ci.medicine.genericName,
          batchNumber: ci.selectedBatchNumber,
          quantityDispensed: convertToUnits(
            ci.quantity,
            ci.unitType,
            ci.medicine.stripsPerBox,
            ci.medicine.unitsPerStrip
          ),
          indication: "Bacterial Infection (Prescription Dispensed)",
        }
        setAntibioticLogs((prev) => [antibioticEntry, ...prev])
      }
    })

    // 5. Append to Sales History & Reset Cart
    setSalesHistory((prev) => [transaction, ...prev])
    clearCart()
    toast.success(`Sale completed! Invoice #${invoiceNumber} issued.`)
    return transaction
  }

  const refundSale = (invoiceId: string, reason: string) => {
    const sale = salesHistory.find((s) => s.id === invoiceId)
    if (!sale) return

    setSalesHistory((prev) =>
      prev.map((s) => (s.id === invoiceId ? { ...s, status: "Refunded", notes: `Refunded: ${reason}` } : s))
    )

    // Restore stock
    setMedicines((prevMeds) =>
      prevMeds.map((med) => {
        const returnedItems = sale.items.filter((ci) => ci.medicine.id === med.id)
        if (returnedItems.length === 0) return med

        const updatedBatches = med.batches.map((batch) => {
          let batchQty = batch.quantityUnits
          returnedItems.forEach((item) => {
            if (item.selectedBatchNumber === batch.batchNumber) {
              const unitsToAdd = convertToUnits(
                item.quantity,
                item.unitType,
                med.stripsPerBox,
                med.unitsPerStrip
              )
              batchQty += unitsToAdd
            }
          })
          return { ...batch, quantityUnits: batchQty }
        })

        return { ...med, batches: updatedBatches }
      })
    )

    toast.info(`Invoice #${sale.invoiceNumber} has been refunded & stock restored.`)
  }

  // ==========================================
  // MEDICINE & INVENTORY CRUD
  // ==========================================

  const addMedicine = (newMed: Omit<Medicine, "id">) => {
    const id = `med-${Date.now()}`
    const created: Medicine = { ...newMed, id }
    setMedicines((prev) => [created, ...prev])
    toast.success(`Added medicine ${created.brandName} to catalog`)
  }

  const updateMedicine = (id: string, updatedFields: Partial<Medicine>) => {
    setMedicines((prev) => prev.map((med) => (med.id === id ? { ...med, ...updatedFields } : med)))
    toast.success("Medicine updated")
  }

  const adjustMedicineStock = (
    medicineId: string,
    batchNumber: string,
    deltaUnits: number,
    reason: string
  ) => {
    setMedicines((prev) =>
      prev.map((med) => {
        if (med.id !== medicineId) return med
        const updatedBatches = med.batches.map((b) => {
          if (b.batchNumber !== batchNumber) return b
          return { ...b, quantityUnits: Math.max(0, b.quantityUnits + deltaUnits) }
        })
        return { ...med, batches: updatedBatches }
      })
    )
    toast.info(`Adjusted stock by ${deltaUnits > 0 ? "+" : ""}${deltaUnits} units (${reason})`)
  }

  const quarantineBatch = (medicineId: string, batchNumber: string) => {
    setMedicines((prev) =>
      prev.map((med) => {
        if (med.id !== medicineId) return med
        const updatedBatches = med.batches.map((b) => {
          if (b.batchNumber !== batchNumber) return b
          return { ...b, isQuarantined: true }
        })
        return { ...med, batches: updatedBatches }
      })
    )
    toast.warning(`Batch #${batchNumber} has been quarantined for return to supplier.`)
  }

  // ==========================================
  // CUSTOMER LEDGER & DUE SETTLEMENT
  // ==========================================

  const addCustomer = (
    customerData: Omit<CustomerAccount, "id" | "currentDue" | "totalPurchases" | "loyaltyPoints" | "createdDate">
  ): CustomerAccount => {
    const newCust: CustomerAccount = {
      ...customerData,
      id: `cust-${Date.now()}`,
      currentDue: 0,
      totalPurchases: 0,
      loyaltyPoints: 0,
      createdDate: new Date().toISOString().split("T")[0],
    }
    setCustomers((prev) => [newCust, ...prev])
    toast.success(`Customer ${newCust.name} added`)
    return newCust
  }

  const settleCustomerDue = (customerId: string, amountPaid: number, method: PaymentMethodType) => {
    setCustomers((prev) =>
      prev.map((c) => {
        if (c.id !== customerId) return c
        const newDue = Math.max(0, c.currentDue - amountPaid)
        return { ...c, currentDue: newDue }
      })
    )

    // Record cash in if paid in cash
    if (method === "cash") {
      addCashTransaction(
        "in",
        amountPaid,
        `Customer Due settlement from customer #${customerId}`,
        "Customer Settlement"
      )
    }

    toast.success(`Recorded payment of ৳ ${amountPaid} against due ledger.`)
  }

  // ==========================================
  // SUPPLIERS & PROCUREMENT
  // ==========================================

  const addSupplier = (supplierData: Omit<Supplier, "id" | "totalPayable">) => {
    const newSup: Supplier = {
      ...supplierData,
      id: `sup-${Date.now()}`,
      totalPayable: 0,
    }
    setSuppliers((prev) => [newSup, ...prev])
    toast.success(`Supplier ${newSup.companyName} registered`)
  }

  const createPurchaseOrder = (
    supplierId: string,
    items: { medicineId: string; brandName: string; quantityUnits: number; unitTpPrice: number }[]
  ) => {
    const sup = suppliers.find((s) => s.id === supplierId)
    const poNumber = `PO-${Date.now().toString().slice(-6)}`
    const totalAmount = items.reduce((sum, it) => sum + it.quantityUnits * it.unitTpPrice, 0)

    const expectedDate = new Date()
    expectedDate.setDate(expectedDate.getDate() + (sup?.leadTimeDays || 2))

    const newPO: PurchaseOrder = {
      id: `po-${Date.now()}`,
      poNumber,
      supplierId,
      supplierName: sup?.companyName || "Pharmaceutical Supplier",
      createdAt: new Date().toISOString(),
      status: "Sent",
      items: items.map((it) => ({
        medicineId: it.medicineId,
        brandName: it.brandName,
        quantityUnits: it.quantityUnits,
        unitTpPrice: it.unitTpPrice,
        totalTp: it.quantityUnits * it.unitTpPrice,
      })),
      totalAmount,
      expectedDeliveryDate: expectedDate.toISOString().split("T")[0],
    }

    setPurchaseOrders((prev) => [newPO, ...prev])
    toast.success(`Purchase Order #${poNumber} issued to ${newPO.supplierName}`)
  }

  const receiveGRN = (poId: string, batchNumber: string, mfgDate: string, expiryDate: string) => {
    const po = purchaseOrders.find((p) => p.id === poId)
    if (!po) return

    // Update medicines stock with new batches
    setMedicines((prevMeds) =>
      prevMeds.map((med) => {
        const poItem = po.items.find((item) => item.medicineId === med.id)
        if (!poItem) return med

        const existingBatchIndex = med.batches.findIndex((b) => b.batchNumber === batchNumber)
        let updatedBatches = [...med.batches]

        if (existingBatchIndex > -1) {
          updatedBatches[existingBatchIndex] = {
            ...updatedBatches[existingBatchIndex],
            quantityUnits: updatedBatches[existingBatchIndex].quantityUnits + poItem.quantityUnits,
          }
        } else {
          updatedBatches.push({
            batchNumber,
            mfgDate,
            expiryDate,
            quantityUnits: poItem.quantityUnits,
            tpRate: poItem.unitTpPrice,
            mrpRate: med.unitPrice,
          })
        }

        return { ...med, batches: updatedBatches }
      })
    )

    setPurchaseOrders((prev) =>
      prev.map((p) => (p.id === poId ? { ...p, status: "Received" } : p))
    )

    toast.success(`GRN Received for PO #${po.poNumber}. Batches and inventory updated.`)
  }

  // ==========================================
  // SHIFT REGISTER & PETTY CASH
  // ==========================================

  const addCashTransaction = (
    type: "in" | "out",
    amount: number,
    reason: string,
    category: CashTransaction["category"]
  ) => {
    const newTx: CashTransaction = {
      id: `ctx-${Date.now()}`,
      type,
      amount,
      reason,
      category,
      timestamp: new Date().toISOString(),
      recordedBy: shiftRegister.cashierName || "Md. Tanmoy",
    }

    setShiftRegister((prev) => {
      const cashIn = type === "in" ? prev.cashIn + amount : prev.cashIn
      const cashOut = type === "out" ? prev.cashOut + amount : prev.cashOut
      const expected = prev.startingFloat + prev.cashSales + cashIn - cashOut

      return {
        ...prev,
        cashIn,
        cashOut,
        expectedCash: expected,
        transactions: [newTx, ...prev.transactions],
      }
    })

    toast.info(`Recorded cash ${type.toUpperCase()} of ৳ ${amount} (${category})`)
  }

  const closeShift = (actualCash: number, notes?: string) => {
    const discrepancy = actualCash - shiftRegister.expectedCash
    setShiftRegister((prev) => ({
      ...prev,
      status: "Closed",
      endTime: new Date().toISOString(),
      actualCash,
      discrepancy,
      notes: notes || prev.notes,
    }))
    toast.success(`Shift closed. Cash discrepancy: ৳ ${discrepancy >= 0 ? "+" : ""}${discrepancy}`)
  }

  const openShift = (startingFloat: number, cashierName: string) => {
    const newShift: ShiftRegister = {
      id: `shift-${Date.now()}`,
      shiftCode: `SHIFT-${new Date().toISOString().slice(0, 10)}-${Math.floor(10 + Math.random() * 90)}`,
      cashierName,
      startTime: new Date().toISOString(),
      status: "Open",
      startingFloat,
      cashSales: 0,
      mfsSales: 0,
      cardSales: 0,
      dueSales: 0,
      cashIn: 0,
      cashOut: 0,
      expectedCash: startingFloat,
      transactions: [],
      notes: "Shift initiated with float",
    }
    setShiftRegister(newShift)
    toast.success(`New shift opened by ${cashierName} with ৳ ${startingFloat} float.`)
  }

  // ==========================================
  // TEMPERATURE LOGS
  // ==========================================

  const addTemperatureLog = (
    equipmentName: string,
    tempC: number,
    status: "Normal" | "Warning" | "Critical",
    notes?: string
  ) => {
    const now = new Date()
    const newEntry: TemperatureLogEntry = {
      id: `temp-${Date.now()}`,
      date: now.toISOString().split("T")[0],
      time: now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true }),
      equipmentName,
      temperatureC: tempC,
      status,
      recordedBy: shiftRegister.cashierName || "Md. Tanmoy",
      actionTaken: notes,
    }
    setTemperatureLogs((prev) => [newEntry, ...prev])
    toast.success(`Temperature reading recorded: ${tempC}°C (${status})`)
  }

  return (
    <PharmacyContext.Provider
      value={{
        medicines,
        addMedicine,
        updateMedicine,
        adjustMedicineStock,
        quarantineBatch,
        cart,
        cartCustomer,
        setCartCustomer,
        cartDoctor,
        setCartDoctor,
        billDiscountPercent,
        setBillDiscountPercent,
        addToCart,
        updateCartItemQty,
        updateCartItemUnit,
        updateCartItemBatch,
        updateCartItemDosage,
        updateCartItemDiscount,
        removeFromCart,
        clearCart,
        cartSubtotal,
        cartDiscountTotal,
        cartVatTotal,
        cartGrandTotal,
        parkedCarts,
        parkActiveCart,
        recallParkedCart,
        deleteParkedCart,
        salesHistory,
        completeCheckout,
        refundSale,
        customers,
        addCustomer,
        settleCustomerDue,
        suppliers,
        addSupplier,
        purchaseOrders,
        createPurchaseOrder,
        receiveGRN,
        shiftRegister,
        addCashTransaction,
        closeShift,
        openShift,
        antibioticLogs,
        temperatureLogs,
        addTemperatureLog,
      }}
    >
      {children}
    </PharmacyContext.Provider>
  )
}

export function usePharmacy() {
  const context = useContext(PharmacyContext)
  if (!context) {
    throw new Error("usePharmacy must be used within a PharmacyProvider")
  }
  return context
}
