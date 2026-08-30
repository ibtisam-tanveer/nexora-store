import repeat from "@lib/util/repeat"
import { HttpTypes } from "@medusajs/types"
import { Heading, Text } from "@modules/common/components/ui"

import Item from "@modules/cart/components/item"
import SkeletonLineItem from "@modules/skeletons/components/skeleton-line-item"

type ItemsTemplateProps = {
  cart?: HttpTypes.StoreCart
}

const ItemsTemplate = ({ cart }: ItemsTemplateProps) => {
  const items = cart?.items
  const count = items?.reduce((sum, item) => sum + item.quantity, 0) ?? 0

  return (
    <div className="rounded-2xl bg-white shadow-sm p-5 small:p-6">
      <div className="flex items-baseline gap-3 mb-5">
        <Heading className="text-2xl tracking-tight">Cart</Heading>
        {count > 0 && (
          <Text className="text-small-regular text-grey-50">
            {count} {count === 1 ? "item" : "items"}
          </Text>
        )}
      </div>
      <ul className="flex flex-col divide-y divide-grey-10">
        {items
          ? items
              .sort((a, b) => {
                return (a.created_at ?? "") > (b.created_at ?? "") ? -1 : 1
              })
              .map((item) => {
                return (
                  <li key={item.id}>
                    <Item
                      item={item}
                      currencyCode={cart?.currency_code}
                    />
                  </li>
                )
              })
          : repeat(5).map((i) => {
              return <SkeletonLineItem key={i} />
            })}
      </ul>
    </div>
  )
}

export default ItemsTemplate
