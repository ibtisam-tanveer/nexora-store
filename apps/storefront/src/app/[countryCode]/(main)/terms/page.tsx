import { Metadata } from "next"
import { STORE_NAME } from "@lib/constants"
import { Heading, Text } from "@modules/common/components/ui"

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms governing use of ${STORE_NAME}.`,
}

export default function TermsPage() {
  return (
    <div className="content-container py-12 max-w-3xl">
      <Heading level="h1" className="mb-6">
        Terms of Service
      </Heading>
      <Text className="text-ui-fg-subtle mb-4">
        By placing an order on {STORE_NAME} you agree to provide accurate
        delivery information and to pay the stated price in Pakistani Rupees
        (PKR), including applicable sales tax and shipping.
      </Text>
      <Text className="text-ui-fg-subtle mb-4">
        Orders paid by Cash on Delivery are confirmed when our team accepts the
        order. Card payments are authorized through our payment provider.
        Mobiles sold as PTA-approved include the approval status listed on the
        product page. Official warranty is provided by the brand for the period
        shown on each listing.
      </Text>
      <Text className="text-ui-fg-subtle mb-4">
        Returns for unused, sealed electronics follow the policy on the product
        page. Opened devices may be ineligible except for verified defects
        covered by warranty.
      </Text>
      <Text className="text-ui-fg-muted text-sm">
        Last updated: {new Date().getFullYear()}. Placeholder terms — replace
        before going live.
      </Text>
    </div>
  )
}
