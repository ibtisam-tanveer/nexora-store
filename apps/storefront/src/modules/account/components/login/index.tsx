"use client"

import { login } from "@lib/data/customer"
import { STORE_NAME } from "@lib/constants"
import { LOGIN_VIEW } from "@modules/account/templates/login-template"
import ErrorMessage from "@modules/checkout/components/error-message"
import { SubmitButton } from "@modules/checkout/components/submit-button"
import Input from "@modules/common/components/input"
import { Heading, Text } from "@modules/common/components/ui"
import Logo from "@modules/layout/components/logo"
import { useActionState } from "react"

type Props = {
  setCurrentView: (view: LOGIN_VIEW) => void
}

const Login = ({ setCurrentView }: Props) => {
  const [message, formAction] = useActionState(login, null)

  return (
    <div
      className="w-full flex flex-col items-center"
      data-testid="login-page"
    >
      <Logo />
      <Heading level="h1" className="text-2xl tracking-tight mt-5 mb-2">
        Welcome back
      </Heading>
      <Text className="text-center text-small-regular text-grey-60 mb-8">
        Sign in to track orders and check out faster on {STORE_NAME}.
      </Text>
      {message?.state === "verification_required" && (
        <div
          className="w-full mb-6 text-center text-small-regular text-brand-900 bg-accent-50 border border-accent-100 rounded-xl p-4"
          data-testid="login-verification-message"
        >
          We sent a verification link to <strong>{message.email}</strong>.
          Verify your email, then sign in.
        </div>
      )}
      <form className="w-full" action={formAction}>
        <div className="flex flex-col w-full gap-y-3">
          <Input
            label="Email"
            name="email"
            type="email"
            autoComplete="email"
            required
            data-testid="email-input"
          />
          <Input
            label="Password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            data-testid="password-input"
          />
        </div>
        <ErrorMessage
          error={message?.state === "error" ? message.error : null}
          data-testid="login-error-message"
        />
        <SubmitButton data-testid="sign-in-button" className="w-full mt-6">
          Sign in
        </SubmitButton>
      </form>
      <Text className="text-center text-small-regular text-grey-60 mt-6">
        New to {STORE_NAME}?{" "}
        <button
          onClick={() => setCurrentView(LOGIN_VIEW.REGISTER)}
          className="text-accent-700 hover:text-accent-600 font-medium"
          data-testid="register-button"
        >
          Create an account
        </button>
      </Text>
    </div>
  )
}

export default Login
