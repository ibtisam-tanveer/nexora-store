import { Metadata } from "next"

import NotFoundMessage from "@modules/layout/components/not-found-message"

export const metadata: Metadata = {
  title: "Cart not found",
  description: "That cart does not exist.",
}

export default function NotFound() {
  return (
    <NotFoundMessage
      title="Cart not found"
      body="We couldn’t load that cart. Clear site cookies for localhost:8000 and try again, or keep shopping."
    />
  )
}
