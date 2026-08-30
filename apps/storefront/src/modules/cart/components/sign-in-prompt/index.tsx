import { Button, Heading, Text } from "@modules/common/components/ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const SignInPrompt = () => {
  return (
    <div className="rounded-2xl bg-white shadow-sm px-5 py-4 small:px-6 flex items-center justify-between gap-4">
      <div>
        <Heading level="h2" className="text-base tracking-tight">
          Already have an account?
        </Heading>
        <Text className="text-small-regular text-grey-50 mt-1">
          Sign in for a faster checkout.
        </Text>
      </div>
      <LocalizedClientLink href="/account">
        <Button
          variant="secondary"
          className="h-9 shrink-0"
          data-testid="sign-in-button"
        >
          Sign in
        </Button>
      </LocalizedClientLink>
    </div>
  )
}

export default SignInPrompt
