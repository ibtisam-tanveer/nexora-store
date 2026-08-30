import { Suspense } from "react"

import { listCategories } from "@lib/data/categories"
import { listLocales } from "@lib/data/locales"
import { getLocale } from "@lib/data/locale-actions"
import { listRegions } from "@lib/data/regions"
import { StoreRegion } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import AnnouncementBar from "@modules/layout/components/announcement-bar"
import CartButton from "@modules/layout/components/cart-button"
import CategoryNav from "@modules/layout/components/category-nav"
import Logo from "@modules/layout/components/logo"
import SearchBar from "@modules/layout/components/search-bar"
import SideMenu from "@modules/layout/components/side-menu"

export default async function Nav() {
  const [regions, locales, currentLocale, categories] = await Promise.all([
    listRegions().then((regions: StoreRegion[]) => regions),
    listLocales(),
    getLocale(),
    listCategories(),
  ])

  return (
    <div className="sticky top-0 inset-x-0 z-50 group">
      <AnnouncementBar />
      <header className="relative mx-auto duration-200 bg-white text-brand-900 border-b border-grey-20">
        <nav className="content-container flex items-center justify-between gap-x-3 small:gap-x-4 w-full h-[4.25rem] text-small-regular min-w-0">
          <div className="flex items-center h-full gap-x-3 small:gap-x-4 shrink-0">
            <div className="h-full text-brand-900 [&_button]:text-brand-900 [&_button]:hover:text-accent-600">
              <SideMenu
                regions={regions}
                locales={locales}
                currentLocale={currentLocale}
              />
            </div>
            <LocalizedClientLink
              href="/"
              className="hover:opacity-80 transition-opacity whitespace-nowrap"
              data-testid="nav-store-link"
            >
              <Logo priority />
            </LocalizedClientLink>
          </div>

          <div className="hidden medium:flex flex-1 min-w-0 justify-center px-2">
            <SearchBar />
          </div>

          <div className="flex items-center gap-x-4 small:gap-x-6 h-full shrink-0">
            <div className="hidden small:flex items-center gap-x-6 h-full">
              <LocalizedClientLink
                className="hover:text-accent-600 transition-colors"
                href="/account"
                data-testid="nav-account-link"
              >
                Account
              </LocalizedClientLink>
            </div>
            <Suspense
              fallback={
                <LocalizedClientLink
                  className="hover:text-accent-600 transition-colors flex gap-2"
                  href="/cart"
                  data-testid="nav-cart-link"
                >
                  Cart (0)
                </LocalizedClientLink>
              }
            >
              <CartButton />
            </Suspense>
          </div>
        </nav>
        <div className="medium:hidden content-container pb-3 min-w-0">
          <SearchBar mobile />
        </div>
      </header>
      <CategoryNav categories={categories} />
    </div>
  )
}
