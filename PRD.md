# Product Requirement Document (PRD)
## Bangladesh Pharmacy Management & Point of Sale (POS) System

**System Name:** MediPharm BD (স্মার্ট ফার্মেসি ম্যানেজমেন্ট ও পিওএস)  
**Document Version:** 1.0.0  
**Target Market:** Bangladeshi Retail Pharmacies, Model Pharmacies (DGDA Standard), Hospital Outpatient Dispensaries & Chain Medicine Outlets  
**Regulatory Framework:** Directorate General of Drug Administration (DGDA) Bangladesh & Bangladesh Pharmacy Council (PCB) Guidelines  

---

## 1. Executive Summary & Objective

The **MediPharm BD POS & Management System** is a next-generation, high-performance web-based pharmacy management and point-of-sale solution tailored to the distinct operational, commercial, and regulatory realities of Bangladeshi retail pharmacies.

Pharmacies in Bangladesh manage over 30,000+ registered allopathic brand items across diverse dosage forms (tablets, capsules, syrups, suspensions, injections, inhalers, eye drops, ointments, suppositories) produced by prominent national manufacturers (Square, Beximco, Incepta, Renata, Opsonin, Healthcare, ACI, Eskayef, etc.). Retail operations require fractional packaging conversions (Box ⇄ Strip ⇄ Unit/Pcs), strict **FEFO** (First Expired, First Out) batch tracking, DGDA antibiotic & narcotic register compliance, Bengali dosage instructions generation, customer credit/due management (*বাকির খাতা*), multi-channel payments (Cash, bKash, Nagad, Rocket, Cards), and rapid keyboard-centric cashier checkouts.

### Core Goals:
1. **Sub-second Checkout Efficiency**: Enable pharmacists and cashiers to execute billing within 5–10 seconds using full keyboard shortcuts, barcode scanning, and instant generic-to-brand search.
2. **DGDA Model Pharmacy Compliance**: Strict tracking of batch numbers, manufacturer trade prices (TP), maximum retail prices (MRP), expiry alerts (30/60/90 days), and mandatory prescription validation for Schedule G/H antibiotics and controlled substances.
3. **Smart Inventory & Fractional Dispensing**: Seamless unit conversions (Box, Strip, Pcs) with real-time stock sync and automated low-stock reorder triggers.
4. **Comprehensive Financials & Due Ledger**: Track customer dues, supplier purchase orders, returns, gross/net margins, and VAT calculations.
5. **Modern, Responsive & Beautiful User Experience**: Built with variable CSS design tokens, dark/light theme support, accessible shadcn/ui components, and interactive analytical visualizations.

---

## 2. User Personas & Roles

| Role | Primary Responsibilities | Key Needs & Pain Points |
| :--- | :--- | :--- |
| **Pharmacist / Cashier** | Fast counter sales, prescription dispensing, customer due collection, shift closing. | Needs ultra-fast product lookup (brand & generic), hotkeys, automatic strip/piece price conversion, barcode scanning, and instant thermal receipt printing. |
| **Pharmacy Owner / Manager** | Inventory procurement, supplier orders, profit/loss analysis, pricing, employee access. | Needs real-time gross margin insights, dead stock / fast-moving reports, supplier payment ledgers, and shrinkage prevention. |
| **Inventory Supervisor** | Stock receiving (GRN), batch verification, expiry audits, rack/shelf organization. | Needs batch-wise FEFO tracking, near-expiry alerts (30/60/90 days), physical stock audit reconciliation, and return-to-supplier workflows. |
| **DGDA Drug Inspector / Auditor** | Regulatory inspection of antibiotic logs, narcotic registers, temperature logs, drug license validity. | Needs one-click audit reports on antibiotic dispensing, digital prescription archives, and batch traceability. |

---

## 3. Bangladesh Market Specific Requirements

### 3.1. Currency & Formatting
- **Currency**: Bangladeshi Taka (`৳` / `BDT`).
- **Number format**: South Asian numbering convention support (`৳ 1,25,450.00`).
- **Date format**: `DD/MM/YYYY` or `DD-MMM-YYYY` (e.g., `01-Sep-2026`).

### 3.2. Medicine Classification & Dosage Forms
The system accommodates all standard Bangladeshi dosage formats:
- **Tablet (Tab)** - Coated, Chewable, Dispersible, Effervescent, Extended-Release.
- **Capsule (Cap)** - Hard Gelatin, Soft Gelatin, Delayed Release.
- **Syrup / Suspension / Solution (Syr/Susp)** - Paediatric and adult liquid formulations with volume (ml).
- **Injection (Inj)** - IV/IM Vials, Ampoules, Prefilled Syringes.
- **Drop** - Eye, Ear, Nasal Drops.
- **Ointment / Cream / Gel** - Topical applications in grams (g).
- **Inhaler / Rotacap / Nebulizer Respules** - Respiratory products with metered doses.
- **Suppository** - Rectal formulations.
- **Infusion / IV Fluid** - Normal Saline, Dextrose, DNS (500ml/1000ml).
- **Powder / Sachet** - ORS (Oral Rehydration Salts), prebiotic sachets.

### 3.3. Key Manufacturers in Database
Pre-configured with leading Bangladeshi pharmaceutical giants:
- Square Pharmaceuticals PLC
- Beximco Pharmaceuticals Ltd.
- Incepta Pharmaceuticals Ltd.
- Renata Limited
- Healthcare Pharmaceuticals Ltd.
- Opsonin Pharma Ltd.
- ACI Limited
- Eskayef Pharmaceuticals Ltd. (SK+F)
- Popular Pharmaceuticals Ltd.
- The ACME Laboratories Ltd.
- Aristopharma Ltd.
- Drug International Ltd.
- Radiant Pharmaceuticals Ltd.

### 3.4. Unit Conversion Hierarchy
Medicines in Bangladesh are purchased in cartons/boxes, but dispensed in strips or individual tablets/capsules:
- `1 Box = N Strips` (e.g., 1 Box of Napa 500mg = 50 Strips).
- `1 Strip = M Units/Pcs` (e.g., 1 Strip = 10 Tablets).
- `Total Units in Box = N × M` (e.g., 500 Tablets).
- System must allow selling by **Box**, **Strip**, or **Loose Unit (Pcs)** with automated dynamic price scaling:
  $$\text{Unit Price} = \frac{\text{Strip Price}}{\text{Units per Strip}}$$

### 3.5. Local Payment Ecosystem
- **Cash (টাকা)** with quick tender suggestion (৳50, ৳100, ৳500, ৳1000) and change due calculation.
- **MFS (Mobile Financial Services)**: bKash (বিকাশ), Nagad (নগদ), Rocket (রকেট), Upay (উপায়) with transaction ID recording.
- **Cards**: Visa, MasterCard, UnionPay, Amex via POS Terminal.
- **Customer Due / Credit (*বাকির খাতা*)**: Ledger with credit limit validation, phone number verification, and partial payment history.
- **Split Payments**: Combine Cash + MFS, or Cash + Due in a single bill.

### 3.6. Bengali Dosage Prescription Instruction Generator
Quick selection for receipt printout:
- `১+০+১ (খাওয়ার পর)` / 1+0+1 After meal
- `১+১+১ (খাওয়ার আগে)` / 1+1+1 Before meal
- `০+০+১ (রাতে শোয়ার আগে)` / 0+0+1 At bedtime
- `প্রয়োজনে ১টি` / 1 Tablet as needed (SOS)

---

## 4. Detailed Feature & Functional Specifications

### Module 1: High-Speed POS Billing Terminal
- **Instant Search & Autocomplete**:
  - Live search by Brand Name (e.g. "Napa"), Generic (e.g. "Paracetamol"), Manufacturer (e.g. "Square"), Barcode/QR, or Shelf Location.
  - Generic alternative suggestions when the requested brand is out of stock.
- **Cart & Line Item Management**:
  - Quantity increment/decrement, unit selector toggle (`Box`, `Strip`, `Pcs`).
  - Batch selector popup showing batch number, expiry date, FEFO priority, and current stock.
  - Item-level discount and whole-bill discount (% or flat BDT).
  - DGDA Prescription warning badge if antibiotic/schedule drug is added without prescription reference.
- **Customer & Doctor Association**:
  - Quick customer search by mobile number or name.
  - One-click customer creation without leaving POS screen.
  - Doctor name / BMDC registration number input for prescription sales.
- **Hold / Park & Recall Bills**:
  - Park up to 10 active carts when a customer steps away or fetches a prescription.
  - Seamlessly resume parked carts with 1 click.
- **Payment & Checkout**:
  - Multi-tender payment modal (Cash, bKash, Nagad, Card, Customer Credit).
  - Exact cash hotkey, quick change calculator.
- **Receipt Printing & Digital Invoice**:
  - 80mm Thermal Slip format, 58mm Mini format, and Full A4 standard invoice format.
  - Displays Pharmacy Name, DGDA Drug License #, VAT Reg #, Pharmacist Name, Itemized breakdown, Batch #, Expiry, Dosage instructions, and Barcode.
  - Direct print command & download receipt as PDF/text.

### Module 2: Medicine & Inventory Management
- **Medicine Master Database**:
  - Detailed product profile: Brand Name, Generic Name, Dosage Form, Strength, Manufacturer, Category, Storage Type (Room temp / 2°C–8°C Cold Chain), DGDA Category (OTC / Prescription / Antibiotic / Narcotic), Rack & Shelf code (e.g. `Shelf A-03`, `Fridge-1`).
- **Batch & Expiry (FEFO) Engine**:
  - Multi-batch tracking per medicine with distinct Batch ID, Manufacturing Date, Expiry Date, Purchase Rate (TP), MRP, and Quantity.
  - Visual status chips: *Valid*, *Near Expiry (< 90 days)*, *Critical (< 30 days)*, *Expired*.
- **Stock Movements & Stock In / Out**:
  - Physical stock audit count adjustment with reason logging (Damaged, Expired, Theft, Count Correction).
  - Stock threshold alert configuration (Minimum reorder quantity).
- **Barcode & QR Generator**:
  - Generate internal barcodes / EAN-13 codes for loose medicines and print sticker sheets.

### Module 3: Procurement & Supplier Management
- **Supplier Directory**:
  - Company directory (Square, Beximco, Incepta, etc.), Medical Representative (MR) contact info, Territory Officer phone, payment terms.
- **Purchase Orders (PO) & Goods Received Notes (GRN)**:
  - Create PO with automated low-stock prefill.
  - Receive stock against PO with batch entry, expiry date, TP (Trade Price), Vat, and MRP.
- **Supplier Accounts & Payables**:
  - Track supplier invoices, credit balance, payment installments, and purchase returns for damaged/near-expiry stock.

### Module 4: Customer Relations & Credit Ledger (*বাকির খাতা*)
- **Customer Directory**:
  - Patient profiles, contact details, address, chronic illness tags (Diabetes, Hypertension, Asthma).
  - Credit limit and outstanding due balance.
- **Due Collection & Statement**:
  - View itemized sales ledger for credit customers.
  - Settle due balances with instant payment receipt generation.
- **Refill Reminders**:
  - Automated list of chronic patients whose 30-day regular medication is due for refill.

### Module 5: DGDA Regulatory & Compliance Center
- **Antibiotics Dispensing Register**:
  - Log of all antibiotic sales with Doctor Name, BMDC Reg #, Patient Mobile, and Batch #.
- **Narcotic & Controlled Substances Ledger**:
  - Strict audit trail with stock balance and prescription attachments.
- **Expiry Quarantine & Disposal Register**:
  - Automated list of expired/recalled batches quarantined for company return.
- **Cold Chain Temperature Log**:
  - Daily fridge temperature log records (2°C - 8°C) for insulin, vaccines, and biologics.

### Module 6: Cashier Register & Shift Management
- **Register Opening & Closing**:
  - Open shift with starting cash float.
  - Record cash-in / cash-out (expenses like tea, cleaning, local transport).
  - Close shift with expected vs actual cash reconciliation and discrepancy notes.
  - Detailed shift summary printout for cashier handover.

### Module 7: Analytics, Reports & Executive Insights
- **Sales Analytics**:
  - Daily, weekly, monthly, and yearly gross sales, net revenue, discounts given, and VAT collected.
  - Hourly sales volume heatmap to identify peak pharmacy traffic hours.
- **Profitability Metrics**:
  - Gross Profit, Net Profit Margin, and Cost of Goods Sold (COGS).
- **Top Performers & Velocity Analysis**:
  - Top 10 selling medicines by revenue and unit volume.
  - Top therapeutic classes (Antibiotics, Gastric/PPI, NSAIDs, Antidiabetics, Antihypertensives).
  - Slow-moving and non-moving dead stock identification.
- **Expiry Risk Valuation**:
  - Total financial value of stock expiring in <30, <60, and <90 days.

---

## 5. Non-Functional Requirements & Architecture

1. **Design System & Variable CSS**:
   - 100% powered by CSS Custom Properties (Variable CSS) for all colors, typography, spacing, border-radius, shadows, transitions, and z-indexes.
   - Clean, accessible contrast conforming to WCAG 2.1 AA.
   - Fluid responsive layout (Desktop 1920/1440px POS optimized, Tablet 1024/768px, Mobile 375px+).
2. **Component Library Integration**:
   - Maximum leverage of installed Shadcn UI components in `components/ui/` (Button, Card, Badge, Dialog, Drawer, Tabs, Table, Input, Select, ScrollArea, Sheet, DropdownMenu, Command, Popover, Sonner, Chart, Separator, Tooltip, Switch, Skeleton, Calendar).
3. **Performance & Reliability**:
   - Zero-lag instant client search across thousands of mock medicine items.
   - LocalStorage / Memory state preservation to prevent transaction loss during unexpected refreshes.
4. **Localization & Usability**:
   - Dual English and Bengali terminology support for medicine directions and receipt headers.

---

## 6. Success Metrics & KPIs
- Checkout duration reduced to **under 8 seconds** for standard 3-item prescription.
- Zero expired medicines dispensed due to automated **FEFO batch sorting**.
- 100% visibility on customer credit (*বাকি*) balances and supplier payables.
- Complete DGDA audit readiness for antibiotic and temperature compliance.
