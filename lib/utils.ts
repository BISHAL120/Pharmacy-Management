import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { PackagingUnit, Medicine } from "./types"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Format currency into Bangladeshi Taka format (৳ 1,250.00)
 */
export function formatBDT(amount: number | null | undefined): string {
  if (amount === null || amount === undefined || isNaN(amount)) {
    return "৳ 0.00"
  }
  return `৳ ${Number(amount).toLocaleString("en-BD", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`
}

/**
 * Format Date to standard Bangladeshi / DGDA readable format
 */
export function formatDate(dateInput: string | Date | undefined): string {
  if (!dateInput) return "-"
  const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput
  if (isNaN(date.getTime())) return "-"
  
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
}

export function formatDateTime(dateInput: string | Date | undefined): string {
  if (!dateInput) return "-"
  const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput
  if (isNaN(date.getTime())) return "-"
  
  return date.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  })
}

/**
 * Calculate packaging unit equivalent in base units (individual tablets/capsules/pcs)
 */
export function convertToUnits(
  qty: number,
  unitType: PackagingUnit,
  stripsPerBox: number,
  unitsPerStrip: number
): number {
  switch (unitType) {
    case "box":
      return qty * stripsPerBox * unitsPerStrip
    case "strip":
      return qty * unitsPerStrip
    case "pcs":
    default:
      return qty
  }
}

/**
 * Calculate total price based on unit type and item price
 */
export function getPriceForUnit(medicine: Medicine, unitType: PackagingUnit): number {
  switch (unitType) {
    case "box":
      return medicine.boxPrice
    case "strip":
      return medicine.stripPrice
    case "pcs":
    default:
      return medicine.unitPrice
  }
}

/**
 * Calculate remaining expiry days and classification
 */
export function getExpiryStatus(expiryDateStr: string): {
  daysLeft: number
  status: "expired" | "critical" | "warning" | "valid"
  badgeText: string
  colorVar: string
} {
  const now = new Date()
  const exp = new Date(expiryDateStr)
  const diffTime = exp.getTime() - now.getTime()
  const daysLeft = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

  if (daysLeft <= 0) {
    return {
      daysLeft,
      status: "expired",
      badgeText: "Expired",
      colorVar: "var(--color-danger-text)",
    }
  } else if (daysLeft <= 30) {
    return {
      daysLeft,
      status: "critical",
      badgeText: `Critical (${daysLeft}d)`,
      colorVar: "var(--color-danger-text)",
    }
  } else if (daysLeft <= 90) {
    return {
      daysLeft,
      status: "warning",
      badgeText: `Near Expiry (${daysLeft}d)`,
      colorVar: "var(--color-warning-text)",
    }
  } else {
    return {
      daysLeft,
      status: "valid",
      badgeText: `Valid (${daysLeft}d)`,
      colorVar: "var(--color-success-text)",
    }
  }
}

/**
 * Generate standard invoice number (e.g. INV-202609-8472)
 */
export function generateInvoiceNumber(): string {
  const now = new Date()
  const yearMonth = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}`
  const randomSuffix = Math.floor(1000 + Math.random() * 9000)
  return `INV-${yearMonth}-${randomSuffix}`
}
