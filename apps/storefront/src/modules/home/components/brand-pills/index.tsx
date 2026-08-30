import { STORE_BRANDS } from "@lib/constants"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Heading } from "@modules/common/components/ui"

const BrandPills = () => {
  return (
    <div className="content-container py-12">
      <Heading level="h2" className="text-2xl mb-6">
        Shop by brand
      </Heading>
      <ul className="flex flex-wrap gap-3">
        {STORE_BRANDS.map((brand) => (
          <li key={brand}>
            <LocalizedClientLink
              href={`/results/${encodeURIComponent(brand)}`}
              className="inline-flex items-center rounded-full bg-white px-5 py-2 text-small-semi text-brand-900 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
            >
              {brand}
            </LocalizedClientLink>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default BrandPills
