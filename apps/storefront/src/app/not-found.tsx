import { Button, Heading, Text } from "@modules/common/components/ui"
import Logo from "@modules/layout/components/logo"
import { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Page not found",
  description: "That page does not exist.",
}

export default function NotFound() {
  return (
    <div className="content-container py-16 small:py-24">
      <div className="mx-auto max-w-lg rounded-2xl bg-white shadow-sm px-6 py-16 flex flex-col items-center text-center">
        <Link href="/" className="hover:opacity-80 transition-opacity">
          <Logo />
        </Link>
        <Heading level="h1" className="text-2xl tracking-tight mt-6">
          Page not found
        </Heading>
        <Text className="text-base-regular text-grey-60 mt-3 mb-8 max-w-md">
          That page doesn’t exist. Head back to Nexora to keep shopping.
        </Text>
        <Link href="/">
          <Button>Back to Nexora</Button>
        </Link>
      </div>
    </div>
  )
}
