import { Metadata } from "next"
import { STORE_NAME } from "@lib/constants"
import { Heading, Text } from "@modules/common/components/ui"

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${STORE_NAME} for orders, warranty, and support.`,
}

export default function ContactPage() {
  return (
    <div className="content-container py-12 max-w-3xl">
      <Heading level="h1" className="mb-6">
        Contact
      </Heading>
      <Text className="text-ui-fg-subtle mb-4">
        Questions about an order, warranty claim, or PTA-approved mobile? Reach
        the {STORE_NAME} team during business hours.
      </Text>
      <Text className="text-ui-fg-subtle mb-4">
        <strong>Business name:</strong> {STORE_NAME}
        <br />
        <strong>Warehouse:</strong> Warehouse District, Karachi, Sindh, Pakistan
        <br />
        <strong>Email:</strong> support@voltmart.pk
        <br />
        <strong>Phone:</strong> +92-21-0000-0000
      </Text>
      <Text className="text-ui-fg-muted text-sm">
        Warranty service follows the official brand period listed on each
        product. Cash on Delivery is available nationwide.
      </Text>
    </div>
  )
}
