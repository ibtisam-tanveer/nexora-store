"use client"

import { useParams, useRouter } from "next/navigation"
import { FormEvent, useState } from "react"

import Search from "@modules/common/icons/search"

const SearchBar = (_props?: { mobile?: boolean }) => {
  const router = useRouter()
  const { countryCode } = useParams()
  const [query, setQuery] = useState("")

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const trimmed = query.trim()

    if (!trimmed) {
      return
    }

    router.push(
      `/${countryCode}/results/${encodeURIComponent(trimmed)}`
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center w-full min-w-0 max-w-2xl bg-grey-5 rounded-full border border-grey-20 pl-4 pr-1 focus-within:border-brand-800 focus-within:bg-white transition-colors"
      role="search"
    >
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search mobiles, laptops, TVs..."
        aria-label="Search products"
        className="min-w-0 w-full h-10 bg-transparent text-small-regular text-grey-90 placeholder:text-grey-40 placeholder:truncate focus:outline-none"
      />
      <button
        type="submit"
        aria-label="Submit search"
        className="h-8 w-8 shrink-0 rounded-full bg-brand-900 hover:bg-brand-800 text-white flex items-center justify-center transition-colors"
      >
        <Search size="16" />
      </button>
    </form>
  )
}

export default SearchBar
