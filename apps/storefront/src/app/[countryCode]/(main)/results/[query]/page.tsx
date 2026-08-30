import { Metadata } from "next"

import { parseOptionValueIds } from "@lib/util/product-option-filters"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import StoreTemplate from "@modules/store/templates"

type Props = {
  params: Promise<{ countryCode: string; query: string }>
  searchParams: Promise<
    Record<string, string | string[] | undefined> & {
      sortBy?: SortOptions
      page?: string
    }
  >
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { query } = await props.params
  const decoded = decodeURIComponent(query)

  return {
    title: `Results for "${decoded}"`,
    description: `Search results for "${decoded}".`,
  }
}

export default async function SearchResultsPage(props: Props) {
  const { countryCode, query } = await props.params
  const searchParams = await props.searchParams
  const { sortBy, page } = searchParams
  const optionValueIds = parseOptionValueIds(searchParams)

  return (
    <StoreTemplate
      sortBy={sortBy}
      page={page}
      countryCode={countryCode}
      optionValueIds={optionValueIds}
      q={decodeURIComponent(query)}
    />
  )
}
