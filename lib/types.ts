export type DosageForm =
  | "Tablet"
  | "Capsule"
  | "Syrup"
  | "Suspension"
  | "Injection"
  | "Eye Drop"
  | "Ear Drop"
  | "Ointment"
  | "Cream"
  | "Inhaler"
  | "Suppository"
  | "Powder/Sachet"
  | "IV Infusion"

export type DGDACategory = "OTC" | "Prescription" | "Antibiotic" | "Narcotic/Schedule-H"

export type StorageCondition = "Room Temperature (15°C - 25°C)" | "Cold Chain (2°C - 8°C)" | "Cool Place (<20°C)"

export type PackagingUnit = "box" | "strip" | "pcs"

export interface MedicineBatch {
  batchNumber: string
  mfgDate: string
  expiryDate: string
  quantityUnits: number // Total units (e.g., individual tablets/pcs)
  tpRate: number        // Trade Price per unit (cost price)
  mrpRate: number       // Retail Price per unit
  isQuarantined?: boolean
}

export interface Medicine {
  id: string
  brandName: string
  genericName: string
  manufacturer: string
  dosageForm: DosageForm
  strength: string
  category: string
  storageCondition: StorageCondition
  dgdaCategory: DGDACategory
  rackShelfLocation: string
  barcode: string
  description?: string
  
  // Packaging Unit Conversion
  stripsPerBox: number
  unitsPerStrip: number // e.g., 10 tablets in a strip
  
  // Pricing (MRP)
  boxPrice: number      // e.g. ৳600
  stripPrice: number    // e.g. ৳25
  unitPrice: number     // e.g. ৳2.5
  tpPrice: number       // Manufacturer Trade Price per unit
  vatPercent: number    // e.g., 0% for basic drugs, 5% for supplements
  
  minStockAlert: number // Reorder threshold in units
  batches: MedicineBatch[]
}

export interface CartItem {
  cartItemId: string
  medicine: Medicine
  selectedBatchNumber: string
  unitType: PackagingUnit
  quantity: number
  unitPrice: number
  discountPercent: number
  discountAmount: number
  dosageInstruction?: string // e.g. "১+০+১ (খাওয়ার পর)"
  dosageDays?: number
  totalPrice: number
}

export interface CustomerAccount {
  id: string
  name: string
  phone: string
  address: string
  creditLimit: number
  currentDue: number
  totalPurchases: number
  loyaltyPoints: number
  chronicConditions?: string[]
  createdDate: string
}

export interface Supplier {
  id: string
  companyName: string
  representativeName: string
  contactPhone: string
  email: string
  address: string
  totalPayable: number
  leadTimeDays: number
  rating: number
}

export type PaymentMethodType = "cash" | "bkash" | "nagad" | "rocket" | "card" | "due" | "split"

export interface PaymentBreakdown {
  method: PaymentMethodType
  amount: number
  trxId?: string
  cardLast4?: string
}

export interface SaleTransaction {
  id: string
  invoiceNumber: string
  timestamp: string
  cashierName: string
  customerId?: string
  customerName?: string
  customerPhone?: string
  doctorName?: string
  bmdcNumber?: string
  items: CartItem[]
  subtotal: number
  discountTotal: number
  vatTotal: number
  grandTotal: number
  paidAmount: number
  changeDue: number
  dueAmount: number
  payments: PaymentBreakdown[]
  status: "Completed" | "Returned" | "Refunded"
  prescriptionUrl?: string
  notes?: string
}

export interface ParkedCart {
  id: string
  label: string
  createdAt: string
  items: CartItem[]
  customerId?: string
  customerName?: string
  doctorName?: string
}

export interface PurchaseOrderItem {
  medicineId: string
  brandName: string
  quantityUnits: number
  unitTpPrice: number
  totalTp: number
}

export interface PurchaseOrder {
  id: string
  poNumber: string
  supplierId: string
  supplierName: string
  createdAt: string
  status: "Draft" | "Sent" | "Received" | "Cancelled"
  items: PurchaseOrderItem[]
  totalAmount: number
  expectedDeliveryDate: string
}

export interface DuePaymentRecord {
  id: string
  customerId: string
  customerName: string
  amountPaid: number
  paymentMethod: PaymentMethodType
  date: string
  receiptNumber: string
  remainingDue: number
}

export interface CashTransaction {
  id: string
  type: "in" | "out"
  amount: number
  reason: string
  category: "Cash Float" | "Petty Expense" | "Supplier Payment" | "Owner Draw" | "Customer Settlement" | "Other"
  timestamp: string
  recordedBy: string
}

export interface ShiftRegister {
  id: string
  shiftCode: string
  cashierName: string
  startTime: string
  endTime?: string
  status: "Open" | "Closed"
  startingFloat: number
  cashSales: number
  mfsSales: number
  cardSales: number
  dueSales: number
  cashIn: number
  cashOut: number
  expectedCash: number
  actualCash?: number
  discrepancy?: number
  transactions: CashTransaction[]
  notes?: string
}

export interface AntibioticLogEntry {
  id: string
  invoiceNumber: string
  date: string
  patientName: string
  patientAge: number
  patientPhone: string
  doctorName: string
  bmdcNumber: string
  medicineName: string
  genericName: string
  batchNumber: string
  quantityDispensed: number
  indication: string
}

export interface TemperatureLogEntry {
  id: string
  date: string
  time: string
  equipmentName: string // e.g. "Main Cold Chain Refrigerator 1"
  temperatureC: number
  status: "Normal" | "Warning" | "Critical"
  recordedBy: string
  actionTaken?: string
}
