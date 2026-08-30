import { Suspense } from "react"

import { OptionValueIds } from "@lib/util/product-option-filters"
import Breadcrumbs from "@modules/common/components/breadcrumbs"
import { Heading } from "@modules/common/components/ui"
import SkeletonProductGrid from "@modules/skeletons/templates/skeleton-product-grid"
import RefinementList from "@modules/store/components/refinement-list"
import SortSelect from "@modules/store/components/refinement-list/sort-select"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"

import PaginatedProducts from "./paginated-products"

const StoreTemplate = ({
  sortBy,
  page,
  countryCode,
  optionValueIds,
  q,
}: {
  sortBy?: SortOptions
  page?: string
  countryCode: string
  optionValueIds?: OptionValueIds
  q?: string
}) => {
  const pageNumber = page ? parseInt(page) : 1
  const sort = sortBy || "created_at"
  const title = q ? `Results for “${q}”` : "All products"

  return (
    <div className="content-container py-6 small:py-8" data-testid="category-container">
      <Breadcrumbs items={[{ label: q ? "Search results" : "Store" }]} />
      <div className="rounded-2xl bg-white shadow-sm px-5 py-4 mb-4 flex flex-col xsmall:flex-row xsmall:items-center justify-between gap-3">
        <Heading
          level="h1"
          className="text-xl tracking-tight"
          data-testid="store-page-title"
        >
          {title}
        </Heading>
        <SortSelect sortBy={sort} />
      </div>
      <div className="flex flex-col small:flex-row small:items-start gap-4 small:gap-6">
        <RefinementList sortBy={sort} />
        <div className="w-full min-w-0">
          <Suspense fallback={<SkeletonProductGrid />}>
            <PaginatedProducts
              sortBy={sort}
              page={pageNumber}
              countryCode={countryCode}
              optionValueIds={optionValueIds}
              q={q}
            />
          </Suspense>
        </div>
      </div>
    </div>
  )
}

export default StoreTemplate
