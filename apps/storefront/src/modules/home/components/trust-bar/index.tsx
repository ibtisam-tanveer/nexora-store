import { Cash, ShieldCheck, TruckFast } from "@medusajs/icons"
import Refresh from "@modules/common/icons/refresh"
import { Text } from "@modules/common/components/ui"

const items = [
  { icon: ShieldCheck, label: "Official brand warranty" },
  { icon: Cash, label: "Cash on Delivery" },
  { icon: TruckFast, label: "Nationwide shipping" },
  { icon: Refresh, label: "Easy returns on unused items" },
]

const TrustBar = () => {
  return (
    <div className="content-container pb-4">
      <div className="grid grid-cols-2 small:grid-cols-4 gap-3">
        {items.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex items-center gap-3 rounded-2xl bg-white px-4 py-4 shadow-sm text-brand-800"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50">
              <Icon />
            </span>
            <Text className="text-small-regular text-grey-70">{label}</Text>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TrustBar
