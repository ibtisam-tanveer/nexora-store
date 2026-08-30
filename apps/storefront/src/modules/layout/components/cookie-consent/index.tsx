"use client"

import { useEffect, useState } from "react"

const STORAGE_KEY = "pk_store_cookie_consent"

export default function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) {
        setVisible(true)
      }
    } catch {
      setVisible(true)
    }
  }, [])

  const choose = (value: "accepted" | "essential") => {
    try {
      localStorage.setItem(STORAGE_KEY, value)
    } catch {
      /* ignore */
    }
    setVisible(false)
  }

  if (!visible) {
    return null
  }

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 border-t border-ui-border-base bg-white p-4 shadow-lg">
      <div className="content-container flex flex-col gap-3 small:flex-row small:items-center small:justify-between">
        <p className="text-small-regular text-ui-fg-subtle max-w-2xl">
          We use essential cookies for cart and login. Optional analytics cookies
          are only set if you accept. See our{" "}
          <a href="/pk/privacy" className="underline">
            Privacy Policy
          </a>
          .
        </p>
        <div className="flex gap-2 shrink-0">
          <button
            type="button"
            className="px-4 py-2 text-small-regular border border-ui-border-base rounded-rounded"
            onClick={() => choose("essential")}
          >
            Essential only
          </button>
          <button
            type="button"
            className="px-4 py-2 text-small-regular bg-ui-bg-interactive text-ui-fg-on-color rounded-rounded"
            onClick={() => choose("accepted")}
          >
            Accept all
          </button>
        </div>
      </div>
    </div>
  )
}
