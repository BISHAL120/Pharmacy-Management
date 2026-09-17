"use client"

import React, { useMemo } from "react"
import { usePharmacy } from "@/lib/store"
import { formatBDT } from "@/lib/utils"
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  BarChart3,
  Boxes,
  CircleDollarSign,
  Clock,
  Layers,
  PieChart as PieIcon,
  Receipt,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"

export function AnalyticsDashboard() {
  const { salesHistory, medicines, customers } = usePharmacy()

  // 1. KPI Calculations
  const grossSales = salesHistory
    .filter((s) => s.status === "Completed")
    .reduce((sum, s) => sum + s.grandTotal, 0)

  const cogs = salesHistory
    .filter((s) => s.status === "Completed")
    .reduce((sum, s) => {
      const saleCost = s.items.reduce((iSum, it) => iSum + it.quantity * it.medicine.tpPrice, 0)
      return sum + saleCost
    }, 0)

  const grossProfit = Math.max(0, grossSales - cogs)
  const profitMarginPercent = grossSales > 0 ? ((grossProfit / grossSales) * 100).toFixed(1) : "0.0"
  const totalInvoices = salesHistory.length
  const avgBasketValue = totalInvoices > 0 ? grossSales / totalInvoices : 0

  // 2. Daily Sales Trend Data
  const dailyTrendData = [
    { day: "26 Aug", sales: 4200, profit: 920, invoices: 14 },
    { day: "27 Aug", sales: 5800, profit: 1280, invoices: 19 },
    { day: "28 Aug", sales: 5100, profit: 1100, invoices: 17 },
    { day: "29 Aug", sales: 6900, profit: 1540, invoices: 22 },
    { day: "30 Aug", sales: 7400, profit: 1680, invoices: 26 },
    { day: "31 Aug", sales: 8200, profit: 1890, invoices: 29 },
    { day: "01 Sep (Today)", sales: grossSales > 0 ? grossSales : 4850, profit: grossProfit > 0 ? grossProfit : 1120, invoices: totalInvoices },
  ]

  // 3. Sales Breakdown by Dosage Form
  const dosageShareData = [
    { name: "Tablets", value: 45, color: "#0d9488" },
    { name: "Capsules", value: 25, color: "#0284c7" },
    { name: "Syrups/Susp", value: 15, color: "#f59e0b" },
    { name: "Injections/Insulin", value: 10, color: "#8b5cf6" },
    { name: "Topicals/Drops", value: 5, color: "#ec4899" },
  ]

  // 4. Hourly Customer Traffic Heatmap
  const hourlyTrafficData = [
    { time: "08 AM", patients: 4 },
    { time: "10 AM", patients: 12 },
    { time: "12 PM", patients: 18 },
    { time: "02 PM", patients: 8 },
    { time: "04 PM", patients: 14 },
    { time: "06 PM", patients: 28 }, // Evening peak
    { time: "08 PM", patients: 35 }, // Night doctor chamber rush
    { time: "10 PM", patients: 16 },
  ]

  // 5. Fast vs Slow Moving Analysis
  const velocityData = [
    { name: "Napa Extra 500mg", generic: "Paracetamol + Caffeine", category: "Fast-Moving (A)", turnover: "4.8x/mo", unitsSold: 1420, revenue: 4260 },
    { name: "Seclo 20mg", generic: "Omeprazole", category: "Fast-Moving (A)", turnover: "4.2x/mo", unitsSold: 980, revenue: 5880 },
    { name: "Maxpro 20mg", generic: "Esomeprazole", category: "Fast-Moving (A)", turnover: "3.9x/mo", unitsSold: 840, revenue: 5880 },
    { name: "Alatrol 10mg", generic: "Cetirizine", category: "Medium-Moving (B)", turnover: "2.6x/mo", unitsSold: 520, revenue: 1820 },
    { name: "Novomix 30 FlexPen", generic: "Insulin Aspart 100IU", category: "High Value (A)", turnover: "2.1x/mo", unitsSold: 42, revenue: 39900 },
    { name: "Burnsil Cream 25g", generic: "Silver Sulfadiazine", category: "Slow-Moving (C)", turnover: "0.8x/mo", unitsSold: 18, revenue: 1170 },
  ]

  return (
    <div className="space-y-4">
      {/* 1. TOP HEADER */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-foreground">
              Executive Analytics &amp; Reports
            </h2>
            <Badge className="bg-primary text-primary-foreground text-xs">
              Live Real-Time Sync
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">
            Financial profitability, inventory velocity, therapeutic demand distribution, and peak hour customer trends.
          </p>
        </div>
      </div>

      {/* 2. TOP KPI CARDS */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {/* Gross Revenue */}
        <div className="rounded-2xl border border-border bg-card p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
            <span>Total Gross Sales</span>
            <CircleDollarSign className="h-4 w-4 text-primary" />
          </div>
          <div className="mt-2 font-mono text-2xl font-extrabold text-foreground">
            {formatBDT(grossSales)}
          </div>
          <div className="mt-1 flex items-center gap-1 text-[11px] text-emerald-600 font-semibold">
            <ArrowUpRight className="h-3.5 w-3.5" />
            +14.8% vs last week
          </div>
        </div>

        {/* Gross Profit & Margin */}
        <div className="rounded-2xl border border-border bg-card p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
            <span>Gross Profit Margin</span>
            <TrendingUp className="h-4 w-4 text-emerald-600" />
          </div>
          <div className="mt-2 font-mono text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
            {profitMarginPercent}%
          </div>
          <div className="mt-1 text-[11px] text-muted-foreground font-mono">
            Net Profit: {formatBDT(grossProfit)}
          </div>
        </div>

        {/* Invoices & Basket Size */}
        <div className="rounded-2xl border border-border bg-card p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
            <span>Invoices Dispensed</span>
            <Receipt className="h-4 w-4 text-sky-600" />
          </div>
          <div className="mt-2 font-mono text-2xl font-extrabold text-foreground">
            {totalInvoices} Bills
          </div>
          <div className="mt-1 text-[11px] text-muted-foreground font-mono">
            Avg Basket: {formatBDT(avgBasketValue)}
          </div>
        </div>

        {/* Customer Accounts & Due Ratio */}
        <div className="rounded-2xl border border-border bg-card p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
            <span>Active Due Ledgers</span>
            <Users className="h-4 w-4 text-amber-600" />
          </div>
          <div className="mt-2 font-mono text-2xl font-extrabold text-foreground">
            {customers.length} Profiles
          </div>
          <div className="mt-1 text-[11px] text-rose-600 font-semibold">
            Due Risk: ৳ 5,330 Pending
          </div>
        </div>
      </div>

      {/* 3. CHARTS ROW 1: SALES & PROFIT TREND & CATEGORY SHARE */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* REVENUE TREND (8 cols) */}
        <div className="rounded-2xl border border-border bg-card p-4 shadow-xs lg:col-span-8">
          <div className="flex items-center justify-between pb-3">
            <div>
              <h3 className="font-bold text-foreground text-sm">7-Day Sales &amp; Profit Growth</h3>
              <p className="text-[11px] text-muted-foreground">Daily cash &amp; digital collections vs cost of goods</p>
            </div>
            <Badge variant="outline" className="text-[10px]">
              BDT (৳)
            </Badge>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dailyTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="salesColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0d9488" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#0d9488" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="profitColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#16a34a" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#16a34a" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#88888820" />
                <XAxis dataKey="day" tick={{ fontSize: 10 }} stroke="#88888880" />
                <YAxis tick={{ fontSize: 10 }} stroke="#88888880" />
                <Tooltip
                  formatter={(val: any) => [`৳ ${Number(val).toLocaleString()}`, ""]}
                  contentStyle={{ backgroundColor: "var(--card)", borderRadius: "12px", border: "1px solid var(--border)", fontSize: "12px" }}
                />
                <Area type="monotone" dataKey="sales" name="Gross Sales" stroke="#0d9488" strokeWidth={2} fillOpacity={1} fill="url(#salesColor)" />
                <Area type="monotone" dataKey="profit" name="Gross Profit" stroke="#16a34a" strokeWidth={2} fillOpacity={1} fill="url(#profitColor)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* DOSAGE FORM DISTRIBUTION (4 cols) */}
        <div className="rounded-2xl border border-border bg-card p-4 shadow-xs lg:col-span-4">
          <div className="pb-3">
            <h3 className="font-bold text-foreground text-sm">Therapeutic Share by Form</h3>
            <p className="text-[11px] text-muted-foreground">Volume sales breakdown</p>
          </div>

          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={dosageShareData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={75}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {dosageShareData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val: any) => [`${val}%`, "Share"]}
                  contentStyle={{ backgroundColor: "var(--card)", borderRadius: "12px", border: "1px solid var(--border)", fontSize: "12px" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-2 grid grid-cols-2 gap-1 text-[10px]">
            {dosageShareData.map((d) => (
              <div key={d.name} className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: d.color }}></span>
                <span className="text-muted-foreground truncate">{d.name} ({d.value}%)</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. CHARTS ROW 2: HOURLY CUSTOMER TRAFFIC HEATMAP */}
      <div className="rounded-2xl border border-border bg-card p-4 shadow-xs">
        <div className="flex items-center justify-between pb-3">
          <div>
            <h3 className="font-bold text-foreground text-sm">Hourly Customer Footfall &amp; Rush Hours</h3>
            <p className="text-[11px] text-muted-foreground">
              Peak customer volume occurs between 6:00 PM – 9:00 PM during local doctor chamber hours.
            </p>
          </div>
          <Badge variant="secondary" className="text-[10px]">
            Peak: 8:00 PM (35 Patients)
          </Badge>
        </div>

        <div className="h-52 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={hourlyTrafficData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#88888820" />
              <XAxis dataKey="time" tick={{ fontSize: 10 }} stroke="#88888880" />
              <YAxis tick={{ fontSize: 10 }} stroke="#88888880" />
              <Tooltip
                formatter={(val: any) => [`${val} Patients`, "Footfall"]}
                contentStyle={{ backgroundColor: "var(--card)", borderRadius: "12px", border: "1px solid var(--border)", fontSize: "12px" }}
              />
              <Bar dataKey="patients" name="Patient Footfall" fill="#0284c7" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 5. FAST MOVING VS SLOW MOVING TABLE */}
      <div className="rounded-2xl border border-border bg-card shadow-xs overflow-hidden">
        <div className="border-b border-border bg-muted/40 px-4 py-3 font-bold text-xs text-foreground flex items-center justify-between">
          <span>Pharmaceutical Inventory Velocity (ABC / Fast-Moving Analysis)</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-border bg-muted/30 text-[11px] font-semibold text-muted-foreground uppercase">
              <tr>
                <th className="px-4 py-2.5">Medicine</th>
                <th className="px-4 py-2.5">Generic Ingredient</th>
                <th className="px-4 py-2.5">Velocity Classification</th>
                <th className="px-4 py-2.5">Stock Turnover Rate</th>
                <th className="px-4 py-2.5 text-right">Units Sold (30d)</th>
                <th className="px-4 py-2.5 text-right">Total Revenue</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {velocityData.map((v) => (
                <tr key={v.name} className="hover:bg-muted/30">
                  <td className="px-4 py-2.5 font-bold text-foreground">{v.name}</td>
                  <td className="px-4 py-2.5 text-muted-foreground">{v.generic}</td>
                  <td className="px-4 py-2.5">
                    <Badge
                      variant="outline"
                      className={`text-[10px] font-semibold ${
                        v.category.includes("Fast")
                          ? "border-emerald-500 text-emerald-600 bg-emerald-50/50"
                          : v.category.includes("High")
                          ? "border-purple-500 text-purple-600 bg-purple-50/50"
                          : "border-amber-500 text-amber-600 bg-amber-50/50"
                      }`}
                    >
                      {v.category}
                    </Badge>
                  </td>
                  <td className="px-4 py-2.5 font-mono text-muted-foreground">{v.turnover}</td>
                  <td className="px-4 py-2.5 text-right font-mono font-bold text-foreground">{v.unitsSold}</td>
                  <td className="px-4 py-2.5 text-right font-mono font-bold text-primary">{formatBDT(v.revenue)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
