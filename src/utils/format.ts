export function discountedPrice(price: number, pct: number): number {
  if (pct < 1) return price
  return Math.round(price * (1 - pct / 100) * 100) / 100
}

export function formatPrice(amount: number): string {
  return `€${amount.toFixed(2)}`
}

export function formatDate(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return iso
  return date.toLocaleDateString()
}
