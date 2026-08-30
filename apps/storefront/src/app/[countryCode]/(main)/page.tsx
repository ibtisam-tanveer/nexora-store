import { Metadata } from "next"

import { STORE_NAME } from "@lib/constants"
import BrandPills from "@modules/home/components/brand-pills"
import CategoryGrid from "@modules/home/components/category-grid"
import FeaturedProducts from "@modules/home/components/featured-products"
import FlashDeals from "@modules/home/components/flash-deals"
import Hero from "@modules/home/components/hero"
import TrustBar from "@modules/home/components/trust-bar"
import { listCategories } from "@lib/data/categories"
import { listCollections } from "@lib/data/collections"
import { getRegion } from "@lib/data/regions"

export const metadata: Metadata = {
  title: STORE_NAME,
  description: `Shop mobiles, laptops, TVs and home appliances in Pakistan. Official warranty and Cash on Delivery. ${STORE_NAME}.`,
}

export default async function Home(props: {
  params: Promise<{ countryCode: string }>
}) {
  const params = await props.params

  const { countryCode } = params

  const region = await getRegion(countryCode)

  const [{ collections }, categories] = await Promise.all([
    listCollections({ fields: "id, handle, title" }),
    listCategories(),
  ])

  if (!collections || !region) {
    return null
  }

  return (
    <>
      <Hero />
      <TrustBar />
      <CategoryGrid categories={categories} />
      <FlashDeals collections={collections} region={region} />
      <div className="py-4">
        <ul className="flex flex-col gap-x-6">
          <FeaturedProducts collections={collections} region={region} />
        </ul>
      </div>
      <BrandPills />
    </>
  )
}
