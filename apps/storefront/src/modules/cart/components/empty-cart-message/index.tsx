import { Button, Heading, Text } from "@modules/common/components/ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const EmptyCartMessage = () => {
  return (
    <div
      className="rounded-2xl bg-white shadow-sm px-6 py-16 small:py-24 flex flex-col items-center text-center"
      data-testid="empty-cart-message"
    >
      <Heading level="h1" className="text-2xl tracking-tight">
        Your cart is empty
      </Heading>
      <Text className="text-base-regular text-grey-60 mt-3 mb-8 max-w-md">
        Browse mobiles, laptops, and appliances — then check out with Cash on
        Delivery.
      </Text>
      <LocalizedClientLink href="/store">
        <Button>Explore products</Button>
      </LocalizedClientLink>
    </div>
  )
}

export default EmptyCartMessage
