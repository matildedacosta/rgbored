import { Link } from 'react-router'

export type BreadcrumbItem = {
  label: string
  to?: string
}

type BreadcrumbProps = {
  items: BreadcrumbItem[]
}

// The last item is the current page and is not linked
function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex flex-wrap items-center gap-2 font-heading text-lg tracking-widest">
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1

          return (
            <li key={item.label} className="flex items-center gap-2">
              {isCurrent || !item.to ? (
                <span aria-current={isCurrent ? 'page' : undefined} className="text-primary-deep">
                  {item.label}
                </span>
              ) : (
                <Link to={item.to} className="transition-colors hover:text-primary-deep">
                  {item.label}
                </Link>
              )}
              {!isCurrent && (
                <span aria-hidden="true" className="text-black/40">
                  &gt;
                </span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export default Breadcrumb
