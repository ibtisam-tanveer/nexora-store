import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Heading, Text } from "@modules/common/components/ui"

const icons: Record<string, string> = {
  mobiles:
    "M9 3.5h6A1.5 1.5 0 0 1 16.5 5v14A1.5 1.5 0 0 1 15 20.5H9A1.5 1.5 0 0 1 7.5 19V5A1.5 1.5 0 0 1 9 3.5ZM12 17.75h.01",
  laptops:
    "M4 6.5A1.5 1.5 0 0 1 5.5 5h13A1.5 1.5 0 0 1 20 6.5V15H4V6.5ZM2.5 18h19",
  tvs: "M4 6h16v10H4V6Zm4 13h8",
  "home-appliances":
    "M7 4h10v16H7V4Zm3 3h4v6h-4V7Z",
  audio:
    "M9 5v8.5A3 3 0 1 0 12 16V8h4V5H9Z",
  accessories:
    "M8 4h8v3H8V4ZM6 9h12l-1 11H7L6 9Z",
}

const CategoryIcon = ({ handle }: { handle: string }) => {
  const d = icons[handle] ?? icons.accessories

  return (
    <svg
      viewBox="0 0 24 24"
      className="w-6 h-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d={d} />
    </svg>
  )
}

const ArrowIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="w-6 h-6"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

const CategoryGrid = ({
  categories,
}: {
  categories: HttpTypes.StoreProductCategory[]
}) => {
  const topLevel = categories.filter((c) => !c.parent_category)

  if (!topLevel.length) {
    return null
  }

  return (
    <div className="content-container py-12">
      <Heading level="h2" className="text-2xl tracking-tight mb-6">
        Shop by category
      </Heading>
      <ul className="flex gap-3 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-6 px-6 small:mx-0 small:px-0">
        {topLevel.map((c) => (
          <li key={c.id} className="shrink-0 w-28 small:w-32 snap-start">
            <LocalizedClientLink
              href={`/categories/${c.handle}`}
              className="group flex w-full flex-col items-center justify-center gap-3 rounded-2xl bg-white p-5 text-center shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-800 group-hover:bg-accent-50 group-hover:text-accent-700 transition-colors">
                <CategoryIcon handle={c.handle} />
              </span>
              <Text className="text-small-semi text-brand-900">
                {c.name}
              </Text>
            </LocalizedClientLink>
          </li>
        ))}
        <li className="shrink-0 w-28 small:w-32 snap-start">
          <LocalizedClientLink
            href="/store"
            className="group flex w-full flex-col items-center justify-center gap-3 rounded-2xl bg-brand-900 p-5 text-center shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-accent-400 group-hover:bg-accent-400 group-hover:text-brand-900 transition-colors">
              <ArrowIcon />
            </span>
            <Text className="text-small-semi text-white">View all</Text>
          </LocalizedClientLink>
        </li>
      </ul>
    </div>
  )
}

export default CategoryGrid
