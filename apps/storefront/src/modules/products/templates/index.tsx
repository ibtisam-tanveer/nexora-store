import React, { Suspense } from "react"

import Breadcrumbs from "@modules/common/components/breadcrumbs"
import ImageGallery from "@modules/products/components/image-gallery"
import ProductActions from "@modules/products/components/product-actions"
import ProductOnboardingCta from "@modules/products/components/product-onboarding-cta"
import ProductTabs from "@modules/products/components/product-tabs"
import RelatedProducts from "@modules/products/components/related-products"
import ProductInfo from "@modules/products/templates/product-info"
import SkeletonRelatedProducts from "@modules/skeletons/templates/skeleton-related-products"
import { notFound } from "next/navigation"
import { HttpTypes } from "@medusajs/types"

import ProductActionsWrapper from "./product-actions-wrapper"

type ProductTemplateProps = {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
  countryCode: string
  images: HttpTypes.StoreProductImage[]
}

const ProductTemplate: React.FC<ProductTemplateProps> = ({
  product,
  region,
  countryCode,
  images,
}) => {
  if (!product || !product.id) {
    return notFound()
  }

  const category = product.categories?.[0]

  return (
    <>
      <div className="content-container pt-6">
        <Breadcrumbs
          items={[
            ...(category
              ? [
                  {
                    label: category.name,
                    href: `/categories/${category.handle}`,
                  },
                ]
              : []),
            { label: product.title },
          ]}
        />
      </div>
      <div
        className="content-container grid grid-cols-1 small:grid-cols-2 gap-6 small:gap-10 py-4 small:py-8 items-start"
        data-testid="product-container"
      >
        <ImageGallery images={images} />
        <div className="small:sticky small:top-32 rounded-2xl bg-white shadow-sm p-5 small:p-6 flex flex-col gap-5">
          <ProductOnboardingCta />
          <ProductInfo product={product} />
          <Suspense
            fallback={
              <ProductActions
                disabled={true}
                product={product}
                region={region}
              />
            }
          >
            <ProductActionsWrapper id={product.id} region={region} />
          </Suspense>
          <ul className="grid gap-2 text-small-regular text-grey-60 border-t border-grey-10 pt-4">
            <li>Official brand warranty</li>
            <li>Cash on Delivery available</li>
            <li>3–5 day nationwide delivery</li>
          </ul>
        </div>
      </div>
      <div className="content-container pb-8">
        <div className="rounded-2xl bg-white shadow-sm px-5 small:px-6 py-1">
          <ProductTabs product={product} />
        </div>
      </div>
      <div
        className="content-container py-8 small:py-12"
        data-testid="related-products-container"
      >
        <Suspense fallback={<SkeletonRelatedProducts />}>
          <RelatedProducts product={product} countryCode={countryCode} />
        </Suspense>
      </div>
    </>
  )
}

export default ProductTemplate
