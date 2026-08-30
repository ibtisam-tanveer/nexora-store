import { HttpTypes } from "@medusajs/types"
import { isColorOptionTitle } from "@lib/util/color-swatches"
import { clx } from "@modules/common/components/ui"
import ColorSwatch from "@modules/products/components/color-swatch"
import React from "react"

type OptionSelectProps = {
  option: HttpTypes.StoreProductOption
  current: string | undefined
  updateOption: (title: string, value: string) => void
  title: string
  disabled: boolean
  "data-testid"?: string
}

const OptionSelect: React.FC<OptionSelectProps> = ({
  option,
  current,
  updateOption,
  title,
  "data-testid": dataTestId,
  disabled,
}) => {
  const filteredOptions = (option.values ?? []).map((v) => v.value)
  const isColor = isColorOptionTitle(option.title)

  if (isColor) {
    return (
      <div className="flex flex-col gap-y-3">
        <span className="text-sm">Select {title}</span>
        <div className="flex flex-wrap gap-3" data-testid={dataTestId}>
          {filteredOptions.map((v) => (
            <button
              key={v}
              onClick={() => updateOption(option.id, v)}
              disabled={disabled}
              className="disabled:opacity-50"
              data-testid="option-button"
            >
              <ColorSwatch value={v} selected={v === current} size="medium" />
            </button>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-y-3">
      <span className="text-sm">Select {title}</span>
      <div
        className="flex flex-wrap justify-between gap-2"
        data-testid={dataTestId}
      >
        {filteredOptions.map((v) => {
          return (
            <button
              onClick={() => updateOption(option.id, v)}
              key={v}
              className={clx(
                "border border-grey-20 bg-grey-5 text-small-regular h-10 rounded-full px-4 flex items-center",
                {
                  "border-brand-800 ring-1 ring-brand-800 bg-white":
                    v === current,
                  "hover:border-grey-30 transition-colors": v !== current,
                }
              )}
              disabled={disabled}
              data-testid="option-button"
            >
              {v}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default OptionSelect
