import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const CategoryNav = ({
  categories,
}: {
  categories: HttpTypes.StoreProductCategory[]
}) => {
  const topLevel = categories.filter((c) => !c.parent_category)

  if (!topLevel.length) {
    return null
  }

  return (
    <div className="w-full bg-white border-b border-grey-20">
      <nav className="content-container flex items-center gap-x-1 h-11 overflow-x-auto no-scrollbar text-small-regular font-medium text-brand-800">
        {topLevel.map((c) => (
          <LocalizedClientLink
            key={c.id}
            href={`/categories/${c.handle}`}
            className="shrink-0 whitespace-nowrap hover:text-accent-600 hover:bg-grey-5 transition-colors px-3 py-1.5 rounded-md"
          >
            {c.name}
          </LocalizedClientLink>
        ))}
      </nav>
    </div>
  )
}

export default CategoryNav
