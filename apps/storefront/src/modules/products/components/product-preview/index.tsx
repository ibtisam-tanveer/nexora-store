import { Badge, Text } from "@modules/common/components/ui"
import { getProductPrice } from "@lib/util/get-product-price"
import { convertToLocale } from "@lib/util/money"
import { isColorOptionTitle } from "@lib/util/color-swatches"
import {
  getElectronicsMeta,
  hasOfficialWarranty,
} from "@lib/util/electronics-meta"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import ColorSwatch from "@modules/products/components/color-swatch"
import Thumbnail from "../thumbnail"
import PreviewPrice from "./price"

export default async function ProductPreview({
  product,
  isFeatured: _isFeatured,
  region: _region,
}: {
  product: HttpTypes.StoreProduct
  isFeatured?: boolean
  region: HttpTypes.StoreRegion
}) {
  const { cheapestPrice } = getProductPrice({
    product,
  })

  const meta = getElectronicsMeta(product.metadata)
  const colorOption = product.options?.find((o) => isColorOptionTitle(o.title))
  const colorValues = colorOption?.values?.slice(0, 4) ?? []

  const compareAt = meta.compare_at
  const onSale =
    cheapestPrice?.price_type === "sale" ||
    (typeof compareAt === "number" &&
      cheapestPrice != null &&
      compareAt > cheapestPrice.calculated_price_number)

  const percentOff =
    onSale && typeof compareAt === "number" && cheapestPrice
      ? Math.round(
          ((compareAt - cheapestPrice.calculated_price_number) / compareAt) * 100
        )
      : cheapestPrice?.price_type === "sale"
        ? Number(cheapestPrice.percentage_diff)
        : 0

  return (
    <LocalizedClientLink href={`/products/${product.handle}`} className="group">
      <div
        data-testid="product-wrapper"
        className="relative h-full rounded-2xl bg-white p-3 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
      >
        {onSale && percentOff > 0 && (
          <Badge
            color="red"
            className="absolute top-4 left-4 z-10"
            data-testid="discount-badge"
          >
            {percentOff}% OFF
          </Badge>
        )}
        <Thumbnail
          thumbnail={product.thumbnail}
          images={product.images}
          size="square"
          isFeatured={false}
          className="bg-grey-5 shadow-none border-0"
        />
        <div className="flex flex-col gap-y-1 mt-3">
          {hasOfficialWarranty(meta) && (
            <Text className="text-xsmall-regular text-green-700 font-medium">
              Official warranty
            </Text>
          )}
          <Text
            className="text-small-regular text-grey-90 line-clamp-2 min-h-[2.5rem]"
            data-testid="product-title"
          >
            {product.title}
          </Text>

          {colorValues.length > 0 && (
            <div className="flex items-center gap-1">
              {colorValues.map((v) => (
                <ColorSwatch key={v.id} value={v.value} />
              ))}
              {(colorOption?.values?.length ?? 0) > colorValues.length && (
                <Text className="text-xsmall-regular text-grey-40">
                  +{(colorOption?.values?.length ?? 0) - colorValues.length}
                </Text>
              )}
            </div>
          )}

          <div className="flex items-center gap-x-2 mt-1">
            {cheapestPrice && (
              <PreviewPrice
                price={{
                  ...cheapestPrice,
                  price_type: onSale ? "sale" : cheapestPrice.price_type,
                  original_price:
                    onSale && compareAt
                      ? convertToLocale({
                          amount: compareAt,
                          currency_code: cheapestPrice.currency_code,
                        })
                      : cheapestPrice.original_price,
                }}
              />
            )}
          </div>
        </div>
      </div>
    </LocalizedClientLink>
  )
}
