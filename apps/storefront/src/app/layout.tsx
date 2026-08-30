import { getBaseURL } from "@lib/util/env"
import { Plus_Jakarta_Sans } from "next/font/google"
import { Metadata } from "next"
import "styles/globals.css"

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(getBaseURL()),
}

export default function RootLayout(props: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-mode="light"
      style={{ colorScheme: "light" }}
      className={sans.variable}
    >
      <body className={`${sans.className} bg-grey-5 text-grey-90`}>
        <main className="relative">{props.children}</main>
      </body>
    </html>
  )
}
