import { colorToHex } from "@lib/util/color-swatches"
import { clx } from "@modules/common/components/ui"

type ColorSwatchProps = {
  value: string
  selected?: boolean
  size?: "small" | "medium"
}

/**
 * Renders a color circle when the option value maps to a known hex, or a
 * plain text chip fallback otherwise (product options are free-text, so not
 * every value is a recognized color name).
 */
const ColorSwatch = ({ value, selected, size = "small" }: ColorSwatchProps) => {
  const hex = colorToHex(value)

  if (!hex) {
    return (
      <span
        className={clx(
          "inline-flex items-center rounded-full border px-2 text-xsmall-regular",
          selected
            ? "border-brand-800 text-brand-800"
            : "border-grey-30 text-grey-60",
          size === "small" ? "h-5" : "h-7"
        )}
        title={value}
      >
        {value}
      </span>
    )
  }

  return (
    <span
      className={clx(
        "inline-block rounded-full border",
        selected ? "ring-2 ring-brand-800 ring-offset-1" : "border-grey-30",
        size === "small" ? "w-4 h-4" : "w-6 h-6"
      )}
      style={{ backgroundColor: hex }}
      title={value}
    />
  )
}

export default ColorSwatch
