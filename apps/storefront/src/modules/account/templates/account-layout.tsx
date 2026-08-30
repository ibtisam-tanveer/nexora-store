import React from "react"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import AccountNav from "../components/account-nav"
import { HttpTypes } from "@medusajs/types"

interface AccountLayoutProps {
  customer: HttpTypes.StoreCustomer | null
  children: React.ReactNode
}

const AccountLayout: React.FC<AccountLayoutProps> = ({
  customer,
  children,
}) => {
  if (!customer) {
    return (
      <div className="py-8 small:py-12" data-testid="account-page">
        <div className="content-container flex justify-center">{children}</div>
      </div>
    )
  }

  return (
    <div className="py-8 small:py-12" data-testid="account-page">
      <div className="content-container max-w-5xl mx-auto">
        <div className="rounded-2xl bg-white shadow-sm grid grid-cols-1 small:grid-cols-[240px_1fr] p-5 small:p-8 gap-8">
          <AccountNav customer={customer} />
          <div className="flex-1 min-w-0">{children}</div>
        </div>
        <p className="text-small-regular text-grey-50 text-center mt-8">
          Need help?{" "}
          <LocalizedClientLink
            href="/contact"
            className="text-accent-700 hover:text-accent-600"
          >
            Contact us
          </LocalizedClientLink>
        </p>
      </div>
    </div>
  )
}

export default AccountLayout
