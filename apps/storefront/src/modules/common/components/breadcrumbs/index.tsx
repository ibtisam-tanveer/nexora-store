import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Text } from "@modules/common/components/ui"

export type Crumb = {
  label: string
  href?: string
}

const Breadcrumbs = ({ items }: { items: Crumb[] }) => {
  const all: Crumb[] = [{ label: "Home", href: "/" }, ...items]

  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex flex-wrap items-center gap-x-2 text-xsmall-regular text-grey-50">
        {all.map((item, i) => {
          const isLast = i === all.length - 1

          return (
            <li key={`${item.label}-${i}`} className="flex items-center gap-x-2">
              {item.href && !isLast ? (
                <LocalizedClientLink
                  href={item.href}
                  className="hover:text-brand-800 transition-colors"
                >
                  {item.label}
                </LocalizedClientLink>
              ) : (
                <Text
                  as="span"
                  className={
                    isLast ? "text-grey-90 text-xsmall-regular" : undefined
                  }
                >
                  {item.label}
                </Text>
              )}
              {!isLast && <span aria-hidden>/</span>}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export default Breadcrumbs
