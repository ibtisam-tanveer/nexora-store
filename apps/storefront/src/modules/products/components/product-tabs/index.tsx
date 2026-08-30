"use client"

import { ShieldCheck, TruckFast } from "@medusajs/icons"
import Refresh from "@modules/common/icons/refresh"

import Accordion from "./accordion"
import { HttpTypes } from "@medusajs/types"
import { getElectronicsMeta } from "@lib/util/electronics-meta"

type ProductTabsProps = {
  product: HttpTypes.StoreProduct
}

const ProductTabs = ({ product }: ProductTabsProps) => {
  const tabs = [
    {
      label: "Specifications",
      component: <ProductInfoTab product={product} />,
    },
    {
      label: "Shipping & Returns",
      component: <ShippingInfoTab />,
    },
  ]

  return (
    <div className="w-full">
      <Accordion type="multiple" defaultValue={["Specifications"]}>
        {tabs.map((tab) => (
          <Accordion.Item key={tab.label} title={tab.label} value={tab.label}>
            {tab.component}
          </Accordion.Item>
        ))}
      </Accordion>
    </div>
  )
}

const ProductInfoTab = ({ product }: ProductTabsProps) => {
  const meta = getElectronicsMeta(product.metadata)
  const rows = [
    { label: "Brand", value: meta.brand },
    { label: "Display", value: meta.display },
    { label: "RAM", value: meta.ram },
    { label: "Storage", value: meta.storage },
    { label: "Warranty", value: meta.warranty },
    {
      label: "PTA",
      value: meta.pta
        ? meta.pta === "approved"
          ? "Approved"
          : meta.pta
        : undefined,
    },
  ].filter((row) => row.value)

  return (
    <div className="text-small-regular">
      {rows.length ? (
        <dl className="overflow-hidden rounded-xl border border-grey-10">
          {rows.map((row, i) => (
            <div
              key={row.label}
              className={
                i % 2 === 0
                  ? "grid grid-cols-2 gap-4 px-4 py-3 bg-grey-5"
                  : "grid grid-cols-2 gap-4 px-4 py-3 bg-white"
              }
            >
              <dt className="text-grey-60">{row.label}</dt>
              <dd className="text-brand-900 font-medium text-right">
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="text-grey-60">
          Specifications are listed in the product description.
        </p>
      )}
    </div>
  )
}

const shippingItems = [
  {
    icon: TruckFast,
    title: "Pakistan delivery",
    body: "Standard shipping arrives in 3–5 business days nationwide. Express reaches major cities in 1–2 days.",
  },
  {
    icon: ShieldCheck,
    title: "Official warranty",
    body: "Brand warranty is handled through authorized service centres for the period listed on this product.",
  },
  {
    icon: Refresh,
    title: "Easy returns",
    body: "Unused, sealed electronics can be returned per the policy on this page. Opened devices are covered for verified defects under warranty.",
  },
]

const ShippingInfoTab = () => {
  return (
    <ul className="grid grid-cols-1 small:grid-cols-3 gap-3">
      {shippingItems.map(({ icon: Icon, title, body }) => (
        <li
          key={title}
          className="flex items-start gap-3 rounded-xl bg-grey-5 px-4 py-3"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-brand-800 shadow-sm">
            <Icon />
          </span>
          <div className="min-w-0">
            <p className="text-small-semi text-brand-900">{title}</p>
            <p className="text-small-regular text-grey-60 leading-6">{body}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default ProductTabs
