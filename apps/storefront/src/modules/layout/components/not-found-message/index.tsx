import { Button, Heading, Text } from "@modules/common/components/ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Logo from "@modules/layout/components/logo"

const NotFoundMessage = ({
  title = "Page not found",
  body = "That page doesn’t exist. Head back to Nexora to keep shopping.",
}: {
  title?: string
  body?: string
}) => {
  return (
    <div className="content-container py-16 small:py-24">
      <div className="mx-auto max-w-lg rounded-2xl bg-white shadow-sm px-6 py-16 flex flex-col items-center text-center">
        <Logo />
        <Heading level="h1" className="text-2xl tracking-tight mt-6">
          {title}
        </Heading>
        <Text className="text-base-regular text-grey-60 mt-3 mb-8 max-w-md">
          {body}
        </Text>
        <LocalizedClientLink href="/">
          <Button>Back to Nexora</Button>
        </LocalizedClientLink>
      </div>
    </div>
  )
}

export default NotFoundMessage
