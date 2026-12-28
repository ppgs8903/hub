import { Link } from '@tanstack/react-router'
import { ChevronRight } from 'lucide-react'
import { Fragment } from 'react'

// Visible breadcrumb trail; mirrors breadcrumbLd() structured data.
export function Breadcrumbs({ items }: { items: { name: string; to?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-steel">
        {items.map((item, i) => (
          <Fragment key={`${item.name}-${i}`}>
            {i > 0 && (
              <li aria-hidden="true">
                <ChevronRight className="size-3.5" />
              </li>
            )}
            <li>
              {item.to ? (
                <Link to={item.to} className="transition-colors hover:text-primary">
                  {item.name}
                </Link>
              ) : (
                <span aria-current="page" className="font-medium text-charcoal">
                  {item.name}
                </span>
              )}
            </li>
          </Fragment>
        ))}
      </ol>
    </nav>
  )
}
