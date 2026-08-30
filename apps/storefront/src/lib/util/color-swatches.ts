/**
 * Maps common color option-value names to a hex swatch. Product options in
 * this store are free-text (Medusa doesn't have a dedicated "color" type),
 * so this is a best-effort lookup — unrecognized names fall back to a plain
 * text chip in the UI instead of a swatch.
 */
const COLOR_HEX_MAP: Record<string, string> = {
  black: "#111827",
  white: "#FFFFFF",
  grey: "#9CA3AF",
  gray: "#9CA3AF",
  navy: "#1A2736",
  blue: "#2563EB",
  "light blue": "#93C5FD",
  red: "#DC2626",
  maroon: "#7F1D1D",
  green: "#16A34A",
  olive: "#6B7B3A",
  yellow: "#EAB308",
  gold: "#D4AF37",
  orange: "#EA580C",
  brown: "#78350F",
  tan: "#D2B48C",
  beige: "#E8DCC4",
  cream: "#F5F0E1",
  pink: "#EC4899",
  purple: "#9333EA",
  silver: "#C0C0C0",
  charcoal: "#374151",
}

export const isColorOptionTitle = (title: string) =>
  /^colou?r$/i.test(title.trim())

export const colorToHex = (value: string): string | null => {
  return COLOR_HEX_MAP[value.trim().toLowerCase()] ?? null
}
