"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"

import { SortOptions } from "../sort-products"

const sortOptions: { value: SortOptions; label: string }[] = [
  { value: "created_at", label: "Latest" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
]

const SortSelect = ({
  sortBy,
  "data-testid": dataTestId,
}: {
  sortBy: SortOptions
  "data-testid"?: string
}) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const handleChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set("sortBy", value)
    params.delete("page")
    const query = params.toString()
    router.push(query ? `${pathname}?${query}` : pathname)
  }

  return (
    <label className="flex items-center gap-2 text-small-regular text-grey-60 shrink-0">
      <span className="hidden xsmall:inline">Sort</span>
      <select
        value={sortBy}
        onChange={(e) => handleChange(e.target.value)}
        data-testid={dataTestId}
        className="h-9 rounded-full border border-grey-20 bg-grey-5 px-3 text-small-regular text-brand-900 focus:outline-none focus:border-brand-800"
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}

export default SortSelect
