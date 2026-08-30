"use client"

import { useActionState } from "react"
import Input from "@modules/common/components/input"
import { LOGIN_VIEW } from "@modules/account/templates/login-template"
import ErrorMessage from "@modules/checkout/components/error-message"
import { SubmitButton } from "@modules/checkout/components/submit-button"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Heading, Text } from "@modules/common/components/ui"
import { signup } from "@lib/data/customer"
import { STORE_NAME } from "@lib/constants"
import Logo from "@modules/layout/components/logo"

type Props = {
  setCurrentView: (view: LOGIN_VIEW) => void
}

const Register = ({ setCurrentView }: Props) => {
  const [message, formAction] = useActionState(signup, null)

  return (
    <div className="w-full flex flex-col items-center" data-testid="register-page">
      <Logo />
      <Heading level="h1" className="text-2xl tracking-tight mt-5 mb-2">
        Create your account
      </Heading>
      <Text className="text-center text-small-regular text-grey-60 mb-6">
        Save addresses, track orders, and check out faster.
      </Text>
      {message?.state === "verification_required" && (
        <div
          className="w-full mb-4 text-center text-small-regular text-brand-900 bg-accent-50 border border-accent-100 rounded-xl p-4"
          data-testid="register-verification-message"
        >
          We sent a verification link to <strong>{message.email}</strong>.
          Check your inbox, then sign in.
        </div>
      )}
      <form className="w-full flex flex-col" action={formAction}>
        <div className="flex flex-col w-full gap-y-3">
          <Input
            label="First name"
            name="first_name"
            required
            autoComplete="given-name"
            data-testid="first-name-input"
          />
          <Input
            label="Last name"
            name="last_name"
            required
            autoComplete="family-name"
            data-testid="last-name-input"
          />
          <Input
            label="Email"
            name="email"
            required
            type="email"
            autoComplete="email"
            data-testid="email-input"
          />
          <Input
            label="Phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            data-testid="phone-input"
          />
          <Input
            label="Password"
            name="password"
            required
            type="password"
            autoComplete="new-password"
            data-testid="password-input"
          />
        </div>
        <ErrorMessage
          error={message?.state === "error" ? message.error : null}
          data-testid="register-error"
        />
        <Text className="text-center text-xsmall-regular text-grey-50 mt-6">
          By creating an account, you agree to {STORE_NAME}&apos;s{" "}
          <LocalizedClientLink
            href="/privacy"
            className="text-accent-700 hover:text-accent-600"
          >
            Privacy Policy
          </LocalizedClientLink>{" "}
          and{" "}
          <LocalizedClientLink
            href="/terms"
            className="text-accent-700 hover:text-accent-600"
          >
            Terms
          </LocalizedClientLink>
          .
        </Text>
        <SubmitButton className="w-full mt-6" data-testid="register-button">
          Create account
        </SubmitButton>
      </form>
      <Text className="text-center text-small-regular text-grey-60 mt-6">
        Already have an account?{" "}
        <button
          onClick={() => setCurrentView(LOGIN_VIEW.SIGN_IN)}
          className="text-accent-700 hover:text-accent-600 font-medium"
        >
          Sign in
        </button>
      </Text>
    </div>
  )
}

export default Register
