"use client"

import {
  Popover,
  PopoverButton,
  PopoverPanel,
  Transition,
} from "@headlessui/react"
import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"
import { Button } from "@modules/common/components/ui"
import DeleteButton from "@modules/common/components/delete-button"
import LineItemOptions from "@modules/common/components/line-item-options"
import LineItemPrice from "@modules/common/components/line-item-price"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Thumbnail from "@modules/products/components/thumbnail"
import { usePathname } from "next/navigation"
import { Fragment, useEffect, useRef, useState } from "react"

const CartDropdown = ({
  cart: cartState,
}: {
  cart?: HttpTypes.StoreCart | null
}) => {
  const [activeTimer, setActiveTimer] = useState<NodeJS.Timer | undefined>(
    undefined
  )
  const [cartDropdownOpen, setCartDropdownOpen] = useState(false)

  const open = () => setCartDropdownOpen(true)
  const close = () => setCartDropdownOpen(false)

  const totalItems =
    cartState?.items?.reduce((acc, item) => {
      return acc + item.quantity
    }, 0) || 0

  const subtotal = cartState?.subtotal ?? 0
  const itemRef = useRef<number>(totalItems || 0)

  const timedOpen = () => {
    open()

    const timer = setTimeout(close, 5000)

    setActiveTimer(timer)
  }

  const openAndCancel = () => {
    if (activeTimer) {
      clearTimeout(activeTimer)
    }

    open()
  }

  useEffect(() => {
    return () => {
      if (activeTimer) {
        clearTimeout(activeTimer)
      }
    }
  }, [activeTimer])

  const pathname = usePathname()

  useEffect(() => {
    if (itemRef.current !== totalItems && !pathname.includes("/cart")) {
      timedOpen()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [totalItems, itemRef.current])

  const items = (cartState?.items ?? [])
    .slice()
    .sort((a, b) => ((a.created_at ?? "") > (b.created_at ?? "") ? -1 : 1))

  return (
    <div
      className="h-full z-50"
      onMouseEnter={openAndCancel}
      onMouseLeave={close}
    >
      <Popover className="relative h-full">
        <PopoverButton className="h-full">
          <LocalizedClientLink
            className="hover:text-accent-600 transition-colors"
            href="/cart"
            data-testid="nav-cart-link"
          >{`Cart (${totalItems})`}</LocalizedClientLink>
        </PopoverButton>
        <Transition
          show={cartDropdownOpen}
          as={Fragment}
          enter="transition ease-out duration-200"
          enterFrom="opacity-0 translate-y-1"
          enterTo="opacity-100 translate-y-0"
          leave="transition ease-in duration-150"
          leaveFrom="opacity-100 translate-y-0"
          leaveTo="opacity-0 translate-y-1"
        >
          <PopoverPanel
            static
            className="hidden small:flex flex-col absolute top-full right-0 mt-2 z-[70] w-[400px] rounded-2xl bg-white shadow-lg border border-grey-10 text-ui-fg-base overflow-hidden"
            data-testid="nav-cart-dropdown"
          >
            <div className="px-4 py-3 flex items-baseline justify-between gap-3 border-b border-grey-10">
              <h3 className="text-base-semi text-brand-900">Cart</h3>
              {totalItems > 0 && (
                <span className="text-small-regular text-grey-50">
                  {totalItems} {totalItems === 1 ? "item" : "items"}
                </span>
              )}
            </div>
            {cartState && items.length ? (
              <>
                <div className="overflow-y-auto max-h-[min(28rem,55vh)] px-4">
                  {items.map((item) => (
                    <div
                      className="flex items-start gap-3 py-3.5 border-b border-grey-10 last:border-b-0"
                      key={item.id}
                      data-testid="cart-item"
                    >
                      <LocalizedClientLink
                        href={`/products/${item.product_handle}`}
                        className="shrink-0 w-16"
                      >
                        <Thumbnail
                          thumbnail={
                            item.thumbnail ||
                            item.product?.thumbnail ||
                            item.product?.images?.[0]?.url
                          }
                          images={
                            item.product?.images ||
                            item.variant?.product?.images
                          }
                          size="square"
                          className="rounded-xl bg-grey-5 shadow-none p-0"
                        />
                      </LocalizedClientLink>
                      <div className="flex min-w-0 flex-1 flex-col gap-1">
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="text-small-regular text-brand-900 leading-5 line-clamp-2">
                            <LocalizedClientLink
                              href={`/products/${item.product_handle}`}
                              data-testid="product-link"
                            >
                              {item.product_title || item.title}
                            </LocalizedClientLink>
                          </h3>
                          <div className="shrink-0">
                            <LineItemPrice
                              item={item}
                              style="tight"
                              currencyCode={cartState.currency_code}
                            />
                          </div>
                        </div>
                        <LineItemOptions
                          variant={item.variant}
                          data-testid="cart-item-variant"
                          data-value={item.variant}
                        />
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="text-small-regular text-grey-50"
                            data-testid="cart-item-quantity"
                            data-value={item.quantity}
                          >
                            Qty {item.quantity}
                          </span>
                          <DeleteButton
                            id={item.id}
                            className="mt-0"
                            data-testid="cart-item-remove-button"
                          >
                            Remove
                          </DeleteButton>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-4 flex flex-col gap-y-3 border-t border-grey-10 bg-grey-5">
                  <div className="flex items-center justify-between">
                    <span className="text-small-regular text-grey-60">
                      Subtotal
                    </span>
                    <span
                      className="text-base-semi text-brand-900"
                      data-testid="cart-subtotal"
                      data-value={subtotal}
                    >
                      {convertToLocale({
                        amount: subtotal,
                        currency_code: cartState.currency_code,
                      })}
                    </span>
                  </div>
                  <LocalizedClientLink href="/cart" passHref>
                    <Button
                      className="w-full"
                      size="large"
                      data-testid="go-to-cart-button"
                    >
                      Go to cart
                    </Button>
                  </LocalizedClientLink>
                </div>
              </>
            ) : (
              <div className="flex py-12 px-6 flex-col gap-y-3 items-center justify-center text-center">
                <span className="text-small-regular text-grey-60">
                  Your cart is empty.
                </span>
                <LocalizedClientLink href="/store">
                  <Button onClick={close}>Explore products</Button>
                </LocalizedClientLink>
              </div>
            )}
          </PopoverPanel>
        </Transition>
      </Popover>
    </div>
  )
}

export default CartDropdown
