import { notFound } from "next/navigation"
import { Suspense } from "react"

import Breadcrumbs from "@modules/common/components/breadcrumbs"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Heading } from "@modules/common/components/ui"
import SkeletonProductGrid from "@modules/skeletons/templates/skeleton-product-grid"
import SortSelect from "@modules/store/components/refinement-list/sort-select"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import PaginatedProducts from "@modules/store/templates/paginated-products"
import { HttpTypes } from "@medusajs/types"
import { OptionValueIds } from "@lib/util/product-option-filters"

export default function CategoryTemplate({
  category,
  sortBy,
  page,
  countryCode,
  optionValueIds,
}: {
  category: HttpTypes.StoreProductCategory
  sortBy?: SortOptions
  page?: string
  countryCode: string
  optionValueIds?: OptionValueIds
}) {
  const pageNumber = page ? parseInt(page) : 1
  const sort = sortBy || "created_at"

  if (!category || !countryCode) notFound()

  const parents = [] as HttpTypes.StoreProductCategory[]

  const getParents = (category: HttpTypes.StoreProductCategory) => {
    if (category.parent_category) {
      parents.push(category.parent_category)
      getParents(category.parent_category)
    }
  }

  getParents(category)

  const children = category.category_children ?? []

  return (
    <div
      className="content-container py-6 small:py-8"
      data-testid="category-container"
    >
      <Breadcrumbs
        items={[
          ...parents
            .slice()
            .reverse()
            .map((parent) => ({
              label: parent.name,
              href: `/categories/${parent.handle}`,
            })),
          { label: category.name },
        ]}
      />
      <div className="rounded-2xl bg-white shadow-sm px-5 py-4 mb-4 flex flex-col xsmall:flex-row xsmall:items-center justify-between gap-3">
        <Heading
          level="h1"
          className="text-xl tracking-tight"
          data-testid="category-page-title"
        >
          {category.name}
        </Heading>
        <SortSelect
          sortBy={sort}
          data-testid="sort-by-container"
        />
      </div>
      {category.description && (
        <p className="text-small-regular text-grey-60 mb-4">
          {category.description}
        </p>
      )}
      {children.length > 0 && (
        <ul className="flex flex-wrap gap-3 mb-4">
          {children.map((c) => (
            <li key={c.id}>
              <LocalizedClientLink
                href={`/categories/${c.handle}`}
                className="inline-flex items-center rounded-full bg-white px-5 py-2 text-small-semi text-brand-900 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
              >
                {c.name}
              </LocalizedClientLink>
            </li>
          ))}
        </ul>
      )}
      <div className="w-full min-w-0">
        <Suspense
          fallback={
            <SkeletonProductGrid
              numberOfProducts={category.products?.length ?? 8}
            />
          }
        >
          <PaginatedProducts
            sortBy={sort}
            page={pageNumber}
            categoryId={category.id}
            countryCode={countryCode}
            optionValueIds={optionValueIds}
          />
        </Suspense>
      </div>
    </div>
  )
}
