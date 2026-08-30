import { listProducts } from "@lib/data/products"
import { HttpTypes } from "@medusajs/types"
import { Heading } from "@modules/common/components/ui"

import InteractiveLink from "@modules/common/components/interactive-link"
import ProductPreview from "@modules/products/components/product-preview"

const FLASH_DEALS_HANDLE = "flash-deals"

export default async function FlashDeals({
  collections,
  region,
}: {
  collections: HttpTypes.StoreCollection[]
  region: HttpTypes.StoreRegion
}) {
  const collection = collections.find((c) => c.handle === FLASH_DEALS_HANDLE)

  if (!collection) {
    return null
  }

  const {
    response: { products },
  } = await listProducts({
    regionId: region.id,
    queryParams: {
      collection_id: collection.id,
      limit: 8,
      fields:
        "*variants.calculated_price,*variants.options,+variants.inventory_quantity,+metadata",
    },
  })

  if (!products?.length) {
    return null
  }

  return (
    <div className="content-container py-8 small:py-12">
      <div className="flex justify-between items-center mb-6">
        <Heading level="h2" className="text-xl text-brand-900 tracking-tight flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-accent-400" aria-hidden />
          Flash Deals
        </Heading>
        <InteractiveLink href={`/collections/${collection.handle}`}>
          View all
        </InteractiveLink>
      </div>
      <ul className="grid grid-cols-2 small:grid-cols-3 medium:grid-cols-4 gap-x-4 gap-y-6">
        {products.map((product) => (
          <li key={product.id}>
            <ProductPreview product={product} region={region} isFeatured />
          </li>
        ))}
      </ul>
    </div>
  )
}
