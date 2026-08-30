import { HttpTypes } from "@medusajs/types"
import { Badge, Heading, Text } from "@modules/common/components/ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import {
  getElectronicsMeta,
  hasOfficialWarranty,
} from "@lib/util/electronics-meta"

type ProductInfoProps = {
  product: HttpTypes.StoreProduct
}

const ProductInfo = ({ product }: ProductInfoProps) => {
  const meta = getElectronicsMeta(product.metadata)

  return (
    <div id="product-info" className="flex flex-col gap-y-3">
      {product.collection && (
        <LocalizedClientLink
          href={`/collections/${product.collection.handle}`}
          className="text-small-regular text-accent-700 hover:text-accent-600"
        >
          {product.collection.title}
        </LocalizedClientLink>
      )}
      <Heading
        level="h1"
        className="text-2xl small:text-3xl leading-tight tracking-tight text-brand-900 break-words"
        data-testid="product-title"
      >
        {product.title}
      </Heading>

      <div className="flex flex-wrap gap-2">
        {hasOfficialWarranty(meta) && (
          <Badge color="green">{meta.warranty}</Badge>
        )}
        {meta.pta && (
          <Badge color="navy">
            {meta.pta === "approved" ? "PTA approved" : meta.pta}
          </Badge>
        )}
      </div>

      {product.description && (
        <Text
          className="text-small-regular text-grey-60 whitespace-pre-line break-words"
          data-testid="product-description"
        >
          {product.description}
        </Text>
      )}
    </div>
  )
}

export default ProductInfo
