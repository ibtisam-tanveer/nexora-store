import { listCategories } from "@lib/data/categories"
import { listCollections } from "@lib/data/collections"
import { STORE_NAME } from "@lib/constants"
import { Text, clx } from "@modules/common/components/ui"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Logo from "@modules/layout/components/logo"

export default async function Footer() {
  const { collections } = await listCollections({
    fields: "*products",
  })
  const productCategories = await listCategories()

  return (
    <footer className="bg-brand-900 text-white w-full">
      <div className="content-container flex flex-col w-full">
        <div className="grid grid-cols-1 xsmall:grid-cols-3 gap-4 py-8 border-b border-white/10 text-small-regular text-white/80">
          <p>Official brand warranty</p>
          <p>Cash on Delivery nationwide</p>
          <p>3–5 day Pakistan delivery</p>
        </div>
        <div className="flex flex-col gap-y-10 xsmall:flex-row items-start justify-between py-12 small:py-16">
          <div className="max-w-xs">
            <LocalizedClientLink
              href="/"
              className="hover:opacity-80 transition-opacity"
            >
              <Logo light />
            </LocalizedClientLink>
            <Text className="text-small-regular text-white/70 mt-3">
              Genuine electronics for Pakistan. Official warranty, Cash on
              Delivery, and nationwide shipping from Karachi.
            </Text>
          </div>
          <div className="text-small-regular gap-10 md:gap-x-16 grid grid-cols-2 sm:grid-cols-4">
            {productCategories && productCategories?.length > 0 && (
              <div className="flex flex-col gap-y-2">
                <span className="txt-small-plus text-white">Categories</span>
                <ul
                  className="grid grid-cols-1 gap-2"
                  data-testid="footer-categories"
                >
                  {productCategories
                    ?.filter((c) => !c.parent_category)
                    .map((c) => (
                      <li
                        className="flex flex-col gap-2 text-white/70 txt-small"
                        key={c.id}
                      >
                        <LocalizedClientLink
                          className="hover:text-accent-300 transition-colors"
                          href={`/categories/${c.handle}`}
                          data-testid="category-link"
                        >
                          {c.name}
                        </LocalizedClientLink>
                      </li>
                    ))}
                </ul>
              </div>
            )}
            {collections && collections.length > 0 && (
              <div className="flex flex-col gap-y-2">
                <span className="txt-small-plus text-white">Shop</span>
                <ul
                  className={clx(
                    "grid grid-cols-1 gap-2 text-white/70 txt-small"
                  )}
                >
                  {collections?.slice(0, 6).map((c) => (
                    <li key={c.id}>
                      <LocalizedClientLink
                        className="hover:text-accent-300 transition-colors"
                        href={`/collections/${c.handle}`}
                      >
                        {c.title}
                      </LocalizedClientLink>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="flex flex-col gap-y-2">
              <span className="txt-small-plus text-white">Why {STORE_NAME}</span>
              <ul className="grid grid-cols-1 gap-y-2 text-white/70 txt-small">
                <li>Official brand warranty</li>
                <li>Cash on Delivery nationwide</li>
                <li>PTA-approved mobiles</li>
                <li>3–5 day Pakistan delivery</li>
              </ul>
            </div>
            <div className="flex flex-col gap-y-2">
              <span className="txt-small-plus text-white">Help</span>
              <ul className="grid grid-cols-1 gap-y-2 text-white/70 txt-small">
                <li>
                  <LocalizedClientLink
                    href="/contact"
                    className="hover:text-accent-300 transition-colors"
                  >
                    Contact
                  </LocalizedClientLink>
                </li>
                <li>
                  <LocalizedClientLink
                    href="/privacy"
                    className="hover:text-accent-300 transition-colors"
                  >
                    Privacy
                  </LocalizedClientLink>
                </li>
                <li>
                  <LocalizedClientLink
                    href="/terms"
                    className="hover:text-accent-300 transition-colors"
                  >
                    Terms
                  </LocalizedClientLink>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="flex w-full mb-16 text-white/60 border-t border-white/10 pt-8">
          <Text className="txt-compact-small">
            © {new Date().getFullYear()} {STORE_NAME}. All rights reserved.
          </Text>
        </div>
      </div>
    </footer>
  )
}
