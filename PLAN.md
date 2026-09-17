# Implementation Plan (PLAN.md)
## Bangladesh Pharmacy Management & Point of Sale (POS) System (MediPharm BD)

**Document Version:** 1.0.0  
**Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4 + Variable CSS Design System, Shadcn UI (`components/ui`), Recharts, Lucide Icons, Sonner Toasts.

---

## 1. Architectural Overview

```
pharmacy-management/
├── app/
│   ├── globals.css            # Central Variable CSS Design Tokens & Base Theme
│   ├── layout.tsx             # Root layout with ThemeProvider, Font, and Toaster
│   └── page.tsx               # Main Dashboard & Dynamic Module Container
├── components/
│   ├── theme-provider.tsx     # Theme provider with dark/light mode toggle
│   ├── ui/                    # Installed Shadcn UI primitives
│   ├── layout/
│   │   ├── app-header.tsx     # Top Bar with Store Info, Shift Indicator, Hotkeys & Quick Actions
│   │   └── app-sidebar.tsx    # Responsive Navigation Sidebar with dynamic badges
│   ├── pos/
│   │   ├── pos-terminal.tsx   # Core Cashier POS Terminal Layout
│   │   ├── product-catalog.tsx# Product lookup, live filters & quick-add grid
│   │   ├── pos-cart.tsx       # Live Cart with Unit Switcher (Box/Strip/Pcs), Batch selector
│   │   ├── batch-modal.tsx    # FEFO Batch selector modal
│   │   ├── dosage-modal.tsx   # Bengali/English Dosage Instructions builder
│   │   ├── checkout-modal.tsx # Multi-tender payment (Cash, bKash, Nagad, Card, Due)
│   │   ├── receipt-modal.tsx  # Thermal 80mm / 58mm / A4 Invoice printer
│   │   └── hold-cart-modal.tsx# Parked bills management
│   ├── inventory/
│   │   ├── inventory-list.tsx # Medicine catalog, search, and stock status
│   │   ├── add-medicine-modal.tsx # Add/Edit Medicine & Packaging Master
│   │   ├── batch-expiry-view.tsx  # FEFO & Expiry timeline view (30/60/90 days)
│   │   ├── stock-adjust-modal.tsx # Physical inventory audit reconciliation
│   │   └── barcode-modal.tsx      # Barcode/QR generator & label printer
│   ├── sales/
│   │   ├── sales-history.tsx      # Invoices list, view details, reprint, return
│   │   ├── customer-ledger.tsx    # Bakir Khata (বাকির খাতা) & Due collection
│   │   └── due-payment-modal.tsx  # Settle customer dues with receipt
│   ├── procurement/
│   │   ├── supplier-list.tsx      # Pharmaceutical suppliers (Square, Beximco, etc.)
│   │   ├── purchase-orders.tsx    # PO creation with low-stock prefill
│   │   └── grn-receive-modal.tsx  # Goods Received Note & Batch Entry
│   ├── compliance/
│   │   ├── dgda-center.tsx        # Antibiotic & Narcotic Register, Cold Chain Log
│   │   ├── antibiotic-log.tsx     # Antibiotics dispensing record table
│   │   └── temperature-log.tsx    # Fridge temperature monitoring (2°C–8°C)
│   ├── reports/
│   │   ├── analytics-dashboard.tsx# Sales, Profit, COGS, & Inventory metrics
│   │   └── sales-charts.tsx       # Recharts Visualizations (Sales, Categories, Hourly Traffic)
│   ├── register/
│   │   ├── shift-register.tsx     # Shift open, cash-in/out, closing & handover
│   │   └── cash-flow-modal.tsx    # Record petty cash / daily expenses
│   └── settings/
│       └── store-settings.tsx     # Drug license, DGDA registration, VAT, printer settings
├── lib/
│   ├── types.ts               # Complete TypeScript Interfaces & Types
│   ├── mock-data.ts           # Authentic Bangladeshi Medicine dataset & initial data
│   ├── store.tsx              # Reactive React Context Store for all modules
│   └── utils.ts               # Formatters (BDT currency ৳, dates, barcode, unit conversion)
```

---

## 2. Design System & Variable CSS Strategy

### Variable CSS Architecture (`app/globals.css`)
All styling properties will rely strictly on CSS Custom Properties (`var(--...)`):
- **Color Variables**:
  - Primary Brand (Teal/Emerald Clinical): `--color-primary-50` to `--color-primary-900`
  - Semantic Status:
    - Success/Safe Stock: `--color-success-base`, `--color-success-light`, `--color-success-dark`
    - Warning/Near-Expiry: `--color-warning-base`, `--color-warning-light`, `--color-warning-dark`
    - Danger/Expired/Out-of-Stock: `--color-danger-base`, `--color-danger-light`, `--color-danger-dark`
    - Info/Antibiotic Alert: `--color-info-base`, `--color-info-light`, `--color-info-dark`
  - UI Surfaces: `--color-bg-app`, `--color-bg-surface`, `--color-bg-card`, `--color-bg-muted`, `--color-border-subtle`, `--color-border-strong`
- **Typography Variables**:
  - Font Families: `--font-family-sans`, `--font-family-mono`, `--font-family-bengali`
  - Font Sizes: `--font-size-2xs` (10px), `--font-size-xs` (12px), `--font-size-sm` (13px), `--font-size-base` (14px), `--font-size-md` (16px), `--font-size-lg` (18px), `--font-size-xl` (20px), `--font-size-2xl` (24px), `--font-size-3xl` (30px)
  - Font Weights: `--font-weight-regular` (400), `--font-weight-medium` (500), `--font-weight-semibold` (600), `--font-weight-bold` (700)
  - Line Heights: `--line-height-tight` (1.2), `--line-height-normal` (1.5), `--line-height-relaxed` (1.75)
- **Spacing & Layout Variables**:
  - Spacing Scale: `--space-1` (4px), `--space-2` (8px), `--space-3` (12px), `--space-4` (16px), `--space-6` (24px), `--space-8` (32px)
  - Layout Dimensions: `--sidebar-width-expanded` (260px), `--sidebar-width-collapsed` (72px), `--header-height` (64px)
- **Border Radius Variables**:
  - `--radius-xs` (4px), `--radius-sm` (6px), `--radius-md` (8px), `--radius-lg` (12px), `--radius-xl` (16px), `--radius-full` (9999px)
- **Shadows & Elevation Variables**:
  - `--shadow-sm`, `--shadow-md`, `--shadow-lg`, `--shadow-xl`, `--shadow-glow-teal`

---

## 3. Data Model & Bangladeshi Pharmaceutical Schema

### Core Interfaces:
- **`Medicine`**:
  - `id`, `brandName`, `genericName`, `manufacturer`, `dosageForm` (Tablet, Capsule, Syrup, Suspension, Injection, Drop, Ointment, Inhaler, Suppository), `strength`, `category`, `storageCondition` (Room Temp, Cold Chain 2-8°C), `dgdaCategory` (OTC, Prescription, Antibiotic, Narcotic), `rackShelfLocation`, `unitsPerStrip`, `stripsPerBox`, `boxPrice`, `stripPrice`, `unitPrice`, `tpPrice`, `vatPercent`, `minStockAlert`, `totalUnitsInStock`.
- **`MedicineBatch`**:
  - `batchNumber`, `medicineId`, `mfgDate`, `expiryDate`, `quantityUnits`, `tpRate`, `mrpRate`, `isQuarantined`.
- **`CartItem`**:
  - `medicineId`, `selectedBatchNumber`, `unitType` (`box` | `strip` | `pcs`), `quantity`, `unitPrice`, `discountAmount`, `dosageInstruction` (Bengali/English), `totalPrice`.
- **`SaleTransaction`**:
  - `invoiceId`, `invoiceNumber`, `timestamp`, `cashierId`, `cashierName`, `customerId`, `customerName`, `customerPhone`, `doctorName`, `bmdcNumber`, `items`, `subtotal`, `discountTotal`, `vatTotal`, `grandTotal`, `paidAmount`, `dueAmount`, `paymentMethods` (Cash, bKash, Nagad, Card, Due), `mfsTrxId`, `status`, `prescriptionAttached`.
- **`CustomerAccount`**:
  - `id`, `name`, `phone`, `address`, `creditLimit`, `currentDue`, `totalSpent`, `loyaltyPoints`, `chronicConditions`.
- **`Supplier`**:
  - `id`, `companyName`, `representativeName`, `contactPhone`, `email`, `address`, `totalPayable`, `rating`.
- **`ShiftRegister`**:
  - `id`, `cashierName`, `openingTime`, `closingTime`, `startingFloat`, `cashSales`, `mfsSales`, `cardSales`, `dueSales`, `cashInTotal`, `cashOutTotal`, `expectedCash`, `actualCash`, `difference`, `status`, `notes`.

---

## 4. Implementation Stages & Verification Strategy

1. **Stage 1: Variable CSS Tokens & Theme Setup**
   - Inject all design tokens into `app/globals.css`.
   - Ensure seamless light/dark mode and typography hierarchy.
2. **Stage 2: Types, Mock Data & Context Store**
   - Build `lib/types.ts` with complete domain typing.
   - Build `lib/mock-data.ts` with 40+ authentic Bangladeshi medicines (Square, Beximco, Incepta, etc.), realistic batches, customers, suppliers, sales history, and shifts.
   - Build `lib/store.tsx` offering reactive hooks for POS cart, inventory CRUD, checkout, customer ledger, and shift management.
3. **Stage 3: Shell Layout & Navigation**
   - Build `app-header.tsx` with Store license, shift indicator, quick actions, hotkey listener.
   - Build `app-sidebar.tsx` with clear module switching and badge counters.
4. **Stage 4: High-Speed POS Billing Terminal**
   - Live product search & dosage form filter tabs.
   - Cart with Unit switcher (`Box`, `Strip`, `Pcs`) and price auto-calculation.
   - Batch selector modal with FEFO badge.
   - Bengali Dosage builder modal.
   - Hold/Recall Parked bills.
   - Multi-payment Checkout modal (Cash, bKash, Nagad, Card, Due).
   - Printable Thermal Receipt modal (80mm, 58mm, A4).
5. **Stage 5: Medicine & Inventory Management**
   - Full catalog table with search, dosage form filters, stock level badges.
   - Add/Edit Medicine modal with packaging math.
   - Batch & Expiry Timeline view (Near-expiry 30/60/90 days).
   - Stock count adjustment with audit reasons.
   - Barcode generator & label print modal.
6. **Stage 6: Sales History & Customer Due Ledger (*বাকির খাতা*)**
   - Transaction list with search by invoice/customer, invoice details view, invoice reprint.
   - Customer Due Ledger with credit limits and "Receive Due Payment" modal.
7. **Stage 7: Procurement & Supplier Management**
   - Supplier directory & contact cards.
   - Purchase Order creation & Stock receiving (GRN) with batch entry.
8. **Stage 8: DGDA Regulatory & Compliance Center**
   - Dedicated Antibiotic Dispensing log with BMDC and patient details.
   - Cold-chain temperature log (2°C-8°C).
   - Expiry Quarantine log.
9. **Stage 9: Analytics, Charts & Shift Register**
   - Interactive Recharts for daily/monthly sales, category breakdown, hourly traffic heatmap.
   - Cashier Shift Register with float, cash-in/out petty expenses, closing reconciliation.
10. **Stage 10: Store Settings & Polish**
    - Store Profile (Drug License, DGDA Reg, VAT ID), thermal printer preview, keyboard shortcut helper.
    - End-to-end testing, responsive layout verification, typecheck & build validation.
