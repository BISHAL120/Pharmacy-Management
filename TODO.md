# Project Task List (TODO.md)
## MediPharm BD - Bangladesh Pharmacy Management & POS System

This task list tracks all completed implementations across the system modules.

---

### Phase 1: Foundations & Variable CSS Design System [Completed]
- [x] **1.1. Configure Central Variable CSS (`app/globals.css`)**
  - [x] Define comprehensive color tokens (Medical Teal brand, semantic success, warning, danger, info, surfaces).
  - [x] Define typography variables (font sizes, line heights, font weights).
  - [x] Define layout & spacing variables (spacing scale, header height, sidebar width, card padding).
  - [x] Define border-radius, shadows, transitions, and z-index CSS variables.
  - [x] Ensure dark mode and light mode variable overrides.
- [x] **1.2. Setup Utility Functions & Bengali/BDT Helpers (`lib/utils.ts`)**
  - [x] Format BDT currency (`৳ 1,250.00`).
  - [x] Format dates (`DD/MM/YYYY`, relative dates for expiry countdowns).
  - [x] Packaging calculation helper (Box ⇄ Strip ⇄ Unit conversion).

---

### Phase 2: Domain Types & Bangladeshi Pharma Mock Data [Completed]
- [x] **2.1. Define TypeScript Data Contracts (`lib/types.ts`)**
  - [x] `Medicine`, `DosageForm`, `DGDACategory`, `MedicineBatch`, `StockLocation`.
  - [x] `CartItem`, `PackagingUnit`, `SaleTransaction`, `PaymentMethod`.
  - [x] `CustomerAccount`, `DuePaymentRecord`, `Supplier`, `PurchaseOrder`.
  - [x] `ShiftRegister`, `CashTransaction`, `AntibioticLogEntry`, `TemperatureLogEntry`.
- [x] **2.2. Build Realistic Bangladeshi Mock Database (`lib/mock-data.ts`)**
  - [x] 40+ Authentic Bangladeshi brand medicines across all dosage forms (Napa, Ace, Seclo, Maxpro, Sergel, Alatrol, Fexo, Monas, Ciprocin, Filwel Gold, Calbo-D, Novomix, etc.).
  - [x] Realistic multi-batch inventory with FEFO expiry timelines (Valid, Near Expiry <30d, Near Expiry <90d, Expired).
  - [x] Real Bangladeshi manufacturers (Square, Beximco, Incepta, Renata, Opsonin, Healthcare, ACI, SK+F, Popular, ACME).
  - [x] Mock customers with phone numbers, due balances (*বাকির খাতা*), chronic conditions.
  - [x] Mock suppliers, sales transactions, shift registers, and DGDA antibiotic logs.
- [x] **2.3. Implement Reactive Pharmacy Store (`lib/store.tsx`)**
  - [x] POS Cart state (add, update unit, remove, clear, discount, customer, doctor).
  - [x] Parked / Held carts state (park bill, recall, delete).
  - [x] Inventory live store (search, filter, stock adjust, add medicine, update batch).
  - [x] Sales & Customer Due store (checkout, receive payment, view transactions, refund).
  - [x] Shift Register store (open shift, cash in/out, close shift with discrepancy calculation).
  - [x] Procurement store (create PO, receive GRN).

---

### Phase 3: Shell Layout & Responsive Navigation [Completed]
- [x] **3.1. Build Main Application Shell (`components/layout/`)**
  - [x] `app-header.tsx`: Store branding ("MediPharm BD - Model Pharmacy #DGDA-7842"), active Cashier badge, Shift status indicator, Quick Actions, Keyboard shortcuts modal (`?`), Dark mode toggle.
  - [x] `app-sidebar.tsx`: Collapsible sidebar with module navigation (POS, Inventory, Dispensing, Sales/Due, Procurement, Compliance, Reports, Register, Settings) and real-time badge counters (Near-expiry, Low-stock, Parked carts).
- [x] **3.2. Main View Container (`app/page.tsx`)**
  - [x] Dynamic tab switching with smooth transitions and persistent state.

---

### Phase 4: High-Speed POS Billing Terminal [Completed]
- [x] **4.1. Product Lookup & Quick-Add Grid (`components/pos/product-catalog.tsx`)**
  - [x] Instant search by Brand Name, Generic Name, Manufacturer, Barcode.
  - [x] Dosage form filter pills (All, Tablet, Capsule, Syrup, Injection, Inhaler, Drops, Cold-Chain).
  - [x] Generic alternative recommendations.
  - [x] Stock level indicator & quick add button.
- [x] **4.2. Live Interactive Cart (`components/pos/pos-cart.tsx`)**
  - [x] Quantity controls with live line-item subtotal.
  - [x] Fractional Unit Switcher (`Box`, `Strip`, `Pcs`) with instant price recalculation.
  - [x] Batch selector trigger displaying selected batch and expiry date.
  - [x] Bengali Dosage instruction builder button.
  - [x] Item discount & bill discount controls (% or flat ৳).
  - [x] DGDA prescription alert badge for antibiotics/controlled drugs.
- [x] **4.3. FEFO Batch Selection Modal (`components/pos/batch-modal.tsx`)**
  - [x] Multi-batch list sorted by FEFO (First Expired, First Out) with visual status tags.
- [x] **4.4. Bengali Dosage Prescription Modal (`components/pos/dosage-modal.tsx`)**
  - [x] Preset selection: `১+০+১ (খাওয়ার পর)`, `১+১+১ (খাওয়ার আগে)`, `০+০+১ (শোয়ার আগে)`, `প্রয়োজনে ১টি (SOS)`, custom days.
- [x] **4.5. Hold Cart / Parked Bills Modal (`components/pos/hold-cart-modal.tsx`)**
  - [x] Park active cart with customer name/reference and recall anytime.
- [x] **4.6. Multi-Tender Checkout Modal (`components/pos/checkout-modal.tsx`)**
  - [x] Cash payment with tender suggestions (৳100, ৳500, ৳1000) and change calculator.
  - [x] MFS payment (bKash, Nagad, Rocket) with TrxID input & QR preview.
  - [x] Card payment (Visa/Mastercard) and Customer Due (*বাকি*) with credit limit check.
  - [x] Split payment support.
- [x] **4.7. Thermal Invoice & Print Modal (`components/pos/receipt-modal.tsx`)**
  - [x] Switchable views: 80mm Thermal Slip, 58mm Mini Slip, A4 Standard Invoice.
  - [x] DGDA license #, VAT #, batch #, dosage instructions, barcode, signature line.
  - [x] Direct browser print trigger with print-optimized CSS.

---

### Phase 5: Medicine & Inventory Management [Completed]
- [x] **5.1. Product Master Directory (`components/inventory/inventory-list.tsx`)**
  - [x] Comprehensive data table with sorting, search, category filters, and stock health chips.
- [x] **5.2. Add / Edit Medicine Modal (`components/inventory/add-medicine-modal.tsx`)**
  - [x] Form for Brand, Generic, Manufacturer, Dosage Form, Strength, Packaging ratio (Strips/Box, Units/Strip), TP, MRP, Rack/Shelf location, DGDA Category.
- [x] **5.3. Batch & Expiry Timeline Monitor (`components/inventory/batch-expiry-view.tsx`)**
  - [x] Filter by Expiry status (Valid, Near Expiry <90 days, Critical <30 days, Expired).
  - [x] One-click action to quarantine expired stock for supplier return.
- [x] **5.4. Stock Count Adjustment Modal (`components/inventory/stock-adjust-modal.tsx`)**
  - [x] Physical audit reconciliation with reason codes (Damaged, Expired, Inventory Discrepancy).
- [x] **5.5. Barcode & QR Label Generator (`components/inventory/barcode-modal.tsx`)**
  - [x] Printable sticker sheets with product name, price, batch, and barcode.

---

### Phase 6: Sales History & Customer Due Ledger (*বাকির খাতা*) [Completed]
- [x] **6.1. Sales Invoices Register (`components/sales/sales-history.tsx`)**
  - [x] Search invoices by invoice #, customer name, date range, payment method.
  - [x] Itemized invoice drawer with reprint and return/refund triggers.
- [x] **6.2. Customer Due Ledger (*বাকির খাতা*) (`components/sales/customer-ledger.tsx`)**
  - [x] Customer list with credit limit, total due, total spent, and chronic illness tags.
  - [x] Complete transaction history per customer.
- [x] **6.3. Settle Customer Due Modal (`components/sales/due-payment-modal.tsx`)**
  - [x] Partial / Full due payment collection with payment receipt.

---

### Phase 7: Procurement & Supplier Management [Completed]
- [x] **7.1. Pharmaceutical Supplier Directory (`components/procurement/supplier-list.tsx`)**
  - [x] Supplier profiles (Square, Beximco, etc.), representative contacts, and total payable ledger.
- [x] **7.2. Purchase Order Creator (`components/procurement/purchase-orders.tsx`)**
  - [x] Automated low-stock item suggestions for instant PO generation.
- [x] **7.3. Goods Received Note (GRN) Modal (`components/procurement/grn-receive-modal.tsx`)**
  - [x] Stock receiving with new batch number, manufacturing date, expiry date, TP, and MRP.

---

### Phase 8: DGDA Regulatory & Compliance Center [Completed]
- [x] **8.1. Antibiotic Dispensing Register (`components/compliance/antibiotic-log.tsx` & `components/compliance/dgda-center.tsx`)**
  - [x] DGDA mandatory log tracking Doctor Name, BMDC Reg #, Patient Phone, Diagnosis, and Batch #.
- [x] **8.2. Cold-Chain Temperature Monitor (`components/compliance/temperature-log.tsx` & `components/compliance/dgda-center.tsx`)**
  - [x] Daily fridge log records (2°C–8°C) for insulin, vaccines, and biologics with warning alerts.
- [x] **8.3. Expiry Quarantine Register (`components/compliance/dgda-center.tsx`)**
  - [x] Quarantined batch list ready for DGDA inspection or supplier return.

---

### Phase 9: Analytics, Reports & Cashier Register [Completed]
- [x] **9.1. Financial & Inventory Analytics (`components/reports/analytics-dashboard.tsx`)**
  - [x] KPI cards: Total Gross Revenue, COGS, Net Gross Profit, Total Invoices, Average Basket Value.
  - [x] Recharts: Daily Sales Revenue & Profit Trend, Sales by Category & Dosage Form, Hourly Customer Traffic Heatmap.
  - [x] Fast-Moving vs Slow-Moving / Dead Stock velocity table.
  - [x] Expiry risk financial valuation.
- [x] **9.2. Shift Register & Cash Drawer Management (`components/register/shift-register.tsx`)**
  - [x] Open shift with starting cash float.
  - [x] Petty cash-in / cash-out recorder (`cash-flow-modal.tsx`).
  - [x] Shift closing with expected vs actual cash reconciliation and handover summary.

---

### Phase 10: Store Settings, Keyboard Shortcuts & Polish [Completed]
- [x] **10.1. Store Profile & Printer Configuration (`components/settings/store-settings.tsx`)**
  - [x] Pharmacy name, DGDA Drug License #, VAT Reg #, Address, Model Pharmacy badge.
  - [x] Default receipt printer mode (80mm Thermal, 58mm, A4).
- [x] **10.2. Keyboard Shortcuts Cheat Sheet Modal**
  - [x] Global hotkeys: `F1` (Search), `F2` (Checkout), `F3` (Hold Cart), `F4` (Quick Customer), `F8` (Open Shift), `Esc` (Close Modal), `?` (Shortcuts).
- [x] **10.3. Quality Assurance & Verification**
  - [x] Build & typecheck validation (`npm run typecheck`, `npm run build` with 0 errors).
  - [x] Responsive layout verification (Desktop, Tablet, Mobile).
  - [x] Toast notification checks.
