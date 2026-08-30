import { Metadata } from "next"

import NotFoundMessage from "@modules/layout/components/not-found-message"

export const metadata: Metadata = {
  title: "Page not found",
  description: "That page does not exist.",
}

export default function NotFound() {
  return <NotFoundMessage />
}
