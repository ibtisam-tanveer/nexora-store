import { Heading } from "@modules/common/components/ui"

import ItemsPreviewTemplate from "@modules/cart/templates/preview"
import DiscountCode from "@modules/checkout/components/discount-code"
import CartTotals from "@modules/common/components/cart-totals"
import { HttpTypes } from "@medusajs/types"

const CheckoutSummary = ({ cart }: { cart: HttpTypes.StoreCart }) => {
  return (
    <div className="small:sticky small:top-8">
      <div className="rounded-2xl bg-white shadow-sm p-5 small:p-6 flex flex-col gap-y-5">
        <Heading level="h2" className="text-2xl tracking-tight">
          In your cart
        </Heading>
        <CartTotals totals={cart} />
        <ItemsPreviewTemplate cart={cart} />
        <DiscountCode cart={cart} />
      </div>
    </div>
  )
}

export default CheckoutSummary
