# MediPharm BD (স্মার্ট ফার্মেসি ম্যানেজমেন্ট ও পিওএস)

<div align="center">

![Next.js 16](https://img.shields.io/badge/Next.js-16.2.6-black?style=for-the-badge&logo=next.js)
![React 19](https://img.shields.io/badge/React-19.2.4-blue?style=for-the-badge&logo=react)
![TypeScript 5](https://img.shields.io/badge/TypeScript-5.x-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4.x-38bdf8?style=for-the-badge&logo=tailwind-css)
![DGDA Model Pharmacy Standard](https://img.shields.io/badge/DGDA-Compliant-0d9488?style=for-the-badge&logo=shield)
![Currency BDT](https://img.shields.io/badge/Currency-৳%20BDT-16a34a?style=for-the-badge)

**An enterprise-grade, high-speed Pharmacy Management and Point of Sale (POS) system engineered specifically for Bangladeshi retail pharmacies, DGDA Model Pharmacies, hospital outpatient dispensaries, and chain medicine outlets.**

[Key Features](#-key-features) • [Architecture](#-architecture--project-structure) • [Tech Stack](#-technology-stack) • [Quick Start](#-quick-start) • [Demo Credentials](#-demo-accounts) • [Documentation](#-regulatory--compliance-standards)

</div>

---

## 📋 Table of Contents

- [Overview & Problem Statement](#-overview--problem-statement)
- [Key Features](#-key-features)
  - [1. High-Speed POS Billing Terminal](#1-high-speed-pos-billing-terminal)
  - [2. Fractional Unit Conversion (Box ⇄ Strip ⇄ Unit)](#2-fractional-unit-conversion-box--strip--unit)
  - [3. FEFO Multi-Batch Inventory & Expiry Monitor](#3-fefo-multi-batch-inventory--expiry-monitor)
  - [4. DGDA Model Pharmacy Regulatory & Compliance Center](#4-dgda-model-pharmacy-regulatory--compliance-center)
  - [5. Customer Credit Ledger (বাকির খাতা)](#5-customer-credit-ledger-বাকির-খাতা)
  - [6. Multi-Tender & Split Payment Gateway](#6-multi-tender--split-payment-gateway)
  - [7. Thermal Receipt & Digital Invoicing](#7-thermal-receipt--digital-invoicing)
  - [8. Cashier Shift & Cash Drawer Register](#8-cashier-shift--cash-drawer-register)
  - [9. Procurement & Pharmaceutical Supplier Directory](#9-procurement--pharmaceutical-supplier-directory)
  - [10. Executive Analytics & Visual Heatmaps](#10-executive-analytics--visual-heatmaps)
  - [11. Secure Authentication & Role-Based Access](#11-secure-authentication--role-based-access)
- [Keyboard Shortcuts](#-keyboard-shortcuts)
- [Bangladeshi Pharma Database](#-bangladeshi-pharma-database)
- [Architecture & Project Structure](#-architecture--project-structure)
- [Technology Stack](#-technology-stack)
- [Design System & Variable CSS](#-design-system--variable-css)
- [Quick Start & Local Setup](#-quick-start)
- [Demo Accounts](#-demo-accounts)
- [Regulatory & Compliance Standards](#-regulatory--compliance-standards)
- [License & Acknowledgements](#-license--acknowledgements)

---

## 🎯 Overview & Problem Statement

Retail pharmacies in Bangladesh handle over **30,000+ registered allopathic brand medicines** from leading national manufacturers (Square, Beximco, Incepta, Renata, Opsonin, Healthcare, ACI, Eskayef, etc.). Daily operations face unique challenges:

1. **Fractional Dispensing**: Medicines are procured in cartons/boxes but dispensed in strips or individual loose tablets/capsules.
2. **First Expired, First Out (FEFO)**: High inventory turnover demands strict batch-level expiry prioritization to avoid dispensing expired stock.
3. **DGDA Regulatory Enforcement**: The Directorate General of Drug Administration (DGDA) mandates strict records for antibiotic sales (Schedule-G) and narcotic medications, requiring doctor BMDC numbers and patient details.
4. **Local Credit Culture (*বাকির খাতা*)**: Pharmacies maintain running credit ledgers for chronic patients requiring continuous prescription refills.
5. **Local Payment Ecosystem**: Cash transactions dominate alongside MFS (bKash, Nagad, Rocket) and debit/credit cards, often combined as split payments.
6. **High-Traffic Counter Sales**: Cashiers require sub-second checkout speeds with complete keyboard navigation to serve peak foot-traffic queues.

**MediPharm BD** resolves these challenges with an integrated, ultra-responsive web application designed for maximum cashier velocity, flawless stock reconciliation, and strict DGDA regulatory adherence.

---

## 🚀 Key Features

### 1. High-Speed POS Billing Terminal
- **Sub-Second Product Search**: Instant lookup by Brand Name (e.g. *Napa Extra*), Generic Name (e.g. *Paracetamol*), Manufacturer, Barcode, or Shelf Location (`Shelf A-01`, `Fridge-1`).
- **Generic Alternative Suggestions**: Instantly view equivalent brands with identical generic formulations and strengths when a requested medicine is out of stock.
- **Dosage Form Filter Pills**: Rapidly isolate items by formulation: Tablets, Capsules, Syrups, Injections, Inhalers, Eye/Ear Drops, Ointments, and Cold-Chain items.
- **DGDA Prescription Warning Badges**: Automatic warnings when adding antibiotics or Schedule-G/H medicines without an associated doctor reference.
- **Park & Hold Carts**: Park up to 10 active carts when a patient pauses to fetch a prescription or consults a doctor; resume with a single click.

### 2. Fractional Unit Conversion (Box ⇄ Strip ⇄ Unit)
- Medicines support three dispensing tiers:
  $$\text{1 Box} = N \text{ Strips}, \quad \text{1 Strip} = M \text{ Units/Pcs}, \quad \text{Total Units in Box} = N \times M$$
- Cashiers can toggle between **Box**, **Strip**, and **Pcs** on the fly.
- Real-time price scaling automatically recalculates line item subtotals:
  $$\text{Unit Price} = \frac{\text{Strip Price}}{\text{Units per Strip}}$$

### 3. FEFO Multi-Batch Inventory & Expiry Monitor
- **Automated FEFO Priority**: Batches with the earliest expiry dates are automatically allocated first.
- **Visual Expiry Timelines**:
  - 🟢 **Valid** (>90 days)
  - 🟠 **Near Expiry** (31–90 days)
  - 🔴 **Critical** (≤30 days)
  - 🛑 **Expired** (Quarantined)
- **Stock Audit Reconciliation**: Record physical stock audits with auditable adjustment reasons (Damaged, Expired, Theft, Physical Discrepancy).
- **Barcode & Label Generator**: Generate internal EAN-13 barcodes with printable sticker layouts for loose items.

### 4. DGDA Model Pharmacy Regulatory & Compliance Center
- **Antibiotic Dispensing Register**: Dedicated log tracking Patient Name, Phone, Age, Prescribing Doctor, BMDC Registration #, Diagnosis, Batch #, and Quantity Dispensed.
- **Cold-Chain Temperature Monitor**: Daily logging of refrigerator temperatures (2°C – 8°C) for insulin, vaccines, and biologics with warning notifications for excursions.
- **Expiry Quarantine Hub**: One-click isolation of expired medicines for supplier credit note returns, keeping expired drugs separate from active dispensing stock.

### 5. Customer Credit Ledger (বাকির খাতা)
- Maintain digital ledgers for regular and chronic patients.
- Set credit limits, track outstanding dues, and log chronic condition tags (Diabetes, Hypertension, Asthma).
- **Receive Due Payment**: Collect partial or full credit settlements with instant due collection receipts and balance updates.

### 6. Multi-Tender & Split Payment Gateway
- **Cash**: Quick tender suggestions (৳100, ৳500, ৳1000) and instant change due calculations.
- **MFS (Mobile Financial Services)**: Dedicated inputs for bKash, Nagad, and Rocket with Transaction ID recording.
- **Cards**: Support for Visa, Mastercard, and UnionPay with terminal reference codes.
- **Customer Due (*বাকি*)**: Charge directly against the customer's pre-approved credit balance.
- **Split Tenders**: Combine Cash + bKash, or Cash + Due on a single invoice.

### 7. Thermal Receipt & Digital Invoicing
- Print-ready modal supporting three standard layouts:
  1. **80mm Standard POS Thermal Slip**
  2. **58mm Compact Mini Slip**
  3. **A4 Full Standard Invoice**
- Displays Pharmacy Name, DGDA Drug License #, VAT Reg #, Cashier Name, Itemized Batch/Expiry details, Bengali dosage instructions, and Barcode.
- Built-in `@media print` stylesheets ensure clean physical printer output.

### 8. Cashier Shift & Cash Drawer Register
- **Shift Opening**: Record opening cashier name and initial cash float.
- **Petty Cash Flow**: Record cash-in and cash-out operations (tea, cleaning, delivery, transport) with timestamps and categories.
- **Shift Handover**: Automated closing reconciliation comparing calculated drawer cash against physical count with discrepancy logging.

### 9. Procurement & Pharmaceutical Supplier Directory
- Supplier profiles for Bangladesh's leading manufacturers: Square, Beximco, Incepta, Renata, Opsonin, Healthcare, ACI, Eskayef, Popular, ACME.
- Track Medical Representative (MR) contacts, territory officer numbers, and total payables.
- **Purchase Orders (PO)**: Automatically prefill low-stock items into draft orders.
- **Goods Received Note (GRN)**: Receive shipments with new batch numbers, manufacturing dates, expiry dates, Trade Price (TP), and MRP.

### 10. Executive Analytics & Visual Heatmaps
- Real-time financial KPIs: Gross Revenue, COGS, Net Gross Margin, Average Ticket Value.
- **Interactive Recharts Visualizations**:
  - Daily & Monthly Sales vs Gross Profit Trends.
  - Revenue distribution across therapeutic categories.
  - Hourly customer traffic heatmap for shift staffing optimization.
  - Fast-Moving vs Non-Moving (Dead Stock) velocity analysis.

### 11. Secure Authentication & Role-Based Access
- Clean authentication views: Login, Signup, Forgot Password, Reset Password, and OTP Verification.
- Instant single-click demo role switcher to test different permission tiers.

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Function | Scope |
| :--- | :--- | :--- |
| `F1` | Focus product search input | Global |
| `F2` | Open checkout & payment modal | POS Terminal |
| `F3` | Park / Hold active cart | POS Terminal |
| `F4` | Open quick customer selector | POS Terminal |
| `F8` | Open shift register modal | Global |
| `Esc` | Close active dialog / modal | Global |
| `?` | Show keyboard shortcut cheat sheet | Global |

---

## 💊 Bangladeshi Pharma Database

The system comes pre-loaded with **40+ authentic Bangladeshi brand medicines** spanning essential therapeutic segments:

| Brand Name | Generic Name | Strength | Manufacturer | Dosage Form | DGDA Category |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Napa Extra** | Paracetamol + Caffeine | 500mg+65mg | Square Pharmaceuticals | Tablet | OTC |
| **Ace Plus** | Paracetamol + Caffeine | 500mg+65mg | Square Pharmaceuticals | Tablet | OTC |
| **Seclo 20** | Omeprazole | 20mg | Square Pharmaceuticals | Capsule | OTC |
| **Maxpro 20** | Esomeprazole | 20mg | Renata Limited | Capsule | OTC |
| **Sergel 20** | Esomeprazole | 20mg | Healthcare Pharmaceuticals | Capsule | OTC |
| **Alatrol** | Cetirizine Dihydrochloride | 10mg | Square Pharmaceuticals | Tablet | OTC |
| **Fexo 120** | Fexofenadine HCl | 120mg | Square Pharmaceuticals | Tablet | OTC |
| **Monas 10** | Montelukast | 10mg | ACME Laboratories | Tablet | Prescription |
| **Ciprocin 500** | Ciprofloxacin | 500mg | Square Pharmaceuticals | Tablet | Antibiotic |
| **Azithral 500** | Azithromycin | 500mg | Incepta Pharmaceuticals | Tablet | Antibiotic |
| **Novomix 30** | Biphasic Insulin Aspart | 100 IU/ml | Beximco Pharmaceuticals | Injection | Cold Chain |
| **Filwel Gold** | Multivitamins + Minerals | 32 Ingredients | Square Pharmaceuticals | Tablet | OTC |
| **Calbo-D** | Calcium + Vitamin D3 | 500mg+200IU | Square Pharmaceuticals | Tablet | OTC |

---

## 🏗️ Architecture & Project Structure

```
pharmacy-management/
├── app/
│   ├── (auth)/                    # Multi-step authentication suite
│   │   ├── forgot-password/       # Password recovery workflow
│   │   ├── login/                 # Cashier/Pharmacist login with demo roles
│   │   ├── reset-password/        # Token-based password reset
│   │   ├── signup/                # Model pharmacy onboarding
│   │   ├── verify-otp/            # 6-digit OTP verification
│   │   └── layout.tsx             # Clinical branding & compliance showcase layout
│   ├── globals.css                # Central Variable CSS design system tokens
│   ├── layout.tsx                 # Root layout with fonts, ThemeProvider & Sonner
│   └── page.tsx                   # Main dynamic container & module router
├── components/
│   ├── compliance/
│   │   └── dgda-center.tsx        # Antibiotic register, cold chain & quarantine
│   ├── inventory/
│   │   ├── add-medicine-modal.tsx # Medicine master creation & packaging math
│   │   ├── barcode-modal.tsx      # Barcode/QR generator & sticker sheet printer
│   │   ├── batch-expiry-view.tsx  # FEFO expiry tracker (30/60/90 days)
│   │   ├── inventory-list.tsx     # Filterable medicine catalog & stock indicators
│   │   └── stock-adjust-modal.tsx # Stock count adjustment with audit reasons
│   ├── layout/
│   │   ├── app-header.tsx         # Brand header, shift indicator, quick actions, hotkeys
│   │   └── app-sidebar.tsx        # Responsive navigation with dynamic alert badges
│   ├── pos/
│   │   ├── batch-modal.tsx        # FEFO batch selection modal
│   │   ├── checkout-modal.tsx     # Multi-tender checkout (Cash, MFS, Card, Due)
│   │   ├── customer-modal.tsx     # Fast patient search & creation
│   │   ├── dosage-modal.tsx       # Bengali/English dosage instruction generator
│   │   ├── hold-cart-modal.tsx    # Parked carts management
│   │   ├── pos-cart.tsx           # Interactive cart with Box/Strip/Pcs unit toggle
│   │   ├── pos-terminal.tsx       # Dual-pane high-speed POS terminal
│   │   ├── product-catalog.tsx    # Product catalog with dosage filter pills
│   │   └── receipt-modal.tsx      # Thermal 80mm / 58mm / A4 invoice printer
│   ├── procurement/
│   │   ├── purchase-orders.tsx    # PO creation with low-stock prefill & GRN
│   │   └── supplier-list.tsx      # Pharmaceutical manufacturer directory
│   ├── register/
│   │   └── shift-register.tsx     # Shift open, cash-in/out & closing reconciliation
│   ├── reports/
│   │   └── analytics-dashboard.tsx# Financial KPIs, Recharts graphs & traffic heatmap
│   ├── sales/
│   │   ├── customer-ledger.tsx    # Bakir Khata (বাকির খাতা) ledger
│   │   ├── due-payment-modal.tsx  # Due collection modal with payment receipt
│   │   └── sales-history.tsx      # Transaction invoices, details & returns
│   ├── settings/
│   │   └── store-settings.tsx     # DGDA license, VAT reg, thermal printer config
│   ├── theme-provider.tsx         # Dark/Light theme provider
│   └── ui/                        # Complete Shadcn UI component suite (60+ components)
├── hooks/
│   └── use-mobile.ts              # Responsive breakpoint detection
├── lib/
│   ├── mock-data.ts               # Authentic Bangladeshi pharmaceutical dataset
│   ├── store.tsx                  # React Context store managing state across modules
│   ├── types.ts                   # Complete TypeScript domain contracts & types
│   └── utils.ts                   # Formatters (৳ BDT, dates, packaging math, expiry status)
├── PLAN.md                        # Technical architectural specification
├── PRD.md                         # Product Requirement Document
├── TODO.md                        # Implementation checklist
├── package.json                   # Dependencies and scripts
└── tsconfig.json                  # TypeScript compiler options
```

---

## 💻 Technology Stack

| Layer | Technology | Description |
| :--- | :--- | :--- |
| **Framework** | **Next.js 16.2.6** | App Router with Turbopack for ultra-fast bundling |
| **Runtime / Library** | **React 19.2.4** | Modern functional components, hooks & transitions |
| **Language** | **TypeScript 5.x** | Strict end-to-end type safety across domain models |
| **Styling** | **Tailwind CSS v4** | Pure CSS Custom Properties (Variable CSS tokens) |
| **UI Primitives** | **Shadcn UI + Radix UI** | Accessible, keyboard-friendly UI components |
| **Charts** | **Recharts 3.8.0** | Interactive revenue trends, heatmaps & bar graphs |
| **Icons** | **Lucide React** | Clean clinical & commercial iconography |
| **Notifications** | **Sonner** | Non-blocking toast notifications with status styling |
| **Date Handling** | **Date-fns** | Expiry date arithmetic & countdown formatting |

---

## 🎨 Design System & Variable CSS

The entire styling architecture is built upon CSS Custom Properties defined in `app/globals.css`, enabling effortless theming and WCAG AA contrast compliance:

- **Primary Clinical Brand**: Medical Teal (`--brand-primary: #0d9488`, Dark: `#14b8a6`)
- **Secondary Accent**: Clinical Sky (`--brand-secondary: #0284c7`, Dark: `#38bdf8`)
- **Semantic Indicators**:
  - `Safe Stock`: Emerald (`#16a34a`)
  - `Near Expiry`: Amber / Orange (`#ea580c`)
  - `Critical / Expired`: Crimson (`#dc2626`)
  - `Antibiotics / DGDA`: Royal Blue (`#2563eb`)
  - `Controlled Substances`: Deep Purple (`#9333ea`)
- **Theme Support**: Flawless toggle between Light clinical mode and Deep Navy/Slate dark mode.

---

## ⚡ Quick Start

### Prerequisites
- **Node.js**: v20.x or later
- **Package Manager**: `pnpm` (recommended), `npm`, or `yarn`

### Installation Steps

1. **Clone the repository**:
   ```bash
   git clone https://github.com/BISHAL120/Pharmacy-Management.git
   cd Pharmacy-Management
   ```

2. **Install dependencies**:
   ```bash
   pnpm install
   ```

3. **Start the local development server**:
   ```bash
   pnpm dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Verify TypeScript compilation & production build**:
   ```bash
   pnpm typecheck
   pnpm build
   ```

---

## 🔐 Demo Accounts

You can test the system using the built-in demo profiles on the `/login` screen:

| Role | Name | PCB / Staff ID | Email | Password | Access Level |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Grade-A Pharmacist** | Md. Tanmoy | PCB: 1409/A | `tanmoy@medipharm.com.bd` | `Pharma@2026` | Full POS, Rx & Dispensing |
| **Counter Cashier** | Abdur Rahim | Counter-01 | `cashier@medipharm.com.bd` | `Cashier@2026` | POS & Shift Register |
| **Inventory Supervisor** | Kazi Shahin | WH-02 | `inventory@medipharm.com.bd` | `Stock@2026` | Inventory, Batches & PO |
| **Pharmacy Owner** | Dr. Rafiqul Hasan | Admin | `owner@medipharm.com.bd` | `Admin@2026` | Full System Administration |

*(Clicking any demo card on the login screen automatically populates credentials.)*

---

## 🛡️ Regulatory & Compliance Standards

MediPharm BD adheres strictly to regulatory standards set by:
- **Directorate General of Drug Administration (DGDA)**:
  - *Standard Operating Procedures (SOP) for Model Pharmacies & Model Medicine Shops in Bangladesh*.
  - Mandatory logging of antibiotics (Schedule-G) to prevent antimicrobial resistance (AMR).
  - Storage condition adherence: Cold-chain monitoring (2°C–8°C) for insulins and vaccines.
- **Pharmacy Council of Bangladesh (PCB)**:
  - Requirement for licensed "A-Grade" or "B-Grade" pharmacist supervision during dispensing.
  - Standardized bilingual prescription directions (*খাওয়ার আগে / খাওয়ার পর*).

---

## 📄 License & Acknowledgements

This project is developed for retail pharmacies and healthcare providers in Bangladesh.

- **Author**: [BISHAL120](https://github.com/BISHAL120)
- **Repository**: [https://github.com/BISHAL120/Pharmacy-Management](https://github.com/BISHAL120/Pharmacy-Management)

---

<div align="center">
  <sub>Built with ❤️ for Bangladesh Healthcare &amp; Community Pharmacies.</sub>
</div>
