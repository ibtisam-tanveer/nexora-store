import { Metadata } from "next"
import { STORE_NAME } from "@lib/constants"
import { Heading, Text } from "@modules/common/components/ui"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${STORE_NAME} collects and uses your personal data.`,
}

export default function PrivacyPage() {
  return (
    <div className="content-container py-12 max-w-3xl">
      <Heading level="h1" className="mb-6">
        Privacy Policy
      </Heading>
      <Text className="text-ui-fg-subtle mb-4">
        {STORE_NAME} processes personal data to fulfill electronics orders,
        handle warranty claims, provide customer support, and improve the
        shopping experience. We store account details, addresses, and order
        history on servers used by this application.
      </Text>
      <Text className="text-ui-fg-subtle mb-4">
        We do not sell your personal data. Payment card details are processed by
        our payment providers (for example Stripe) and are not stored on our
        servers. Cash-on-delivery orders collect contact and delivery details
        only.
      </Text>
      <Text className="text-ui-fg-subtle mb-4">
        To request a copy of your data or deletion of your account, contact us
        via the Contact page. Essential cookies are required for cart and
        session functionality; non-essential cookies are only used after consent.
      </Text>
      <Text className="text-ui-fg-muted text-sm">
        Last updated: {new Date().getFullYear()}. Placeholder policy — replace
        before going live.
      </Text>
    </div>
  )
}
