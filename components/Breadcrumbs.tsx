import Link from 'next/link'

export type Crumb = { label: string; href?: string }

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav className="mb-8 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[rgb(var(--text-subtle))]" aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((item, index) => {
          const isLast = index === items.length - 1
          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-2">
              {index > 0 ? <span aria-hidden className="text-[rgb(var(--border-muted))]">/</span> : null}
              {item.href && !isLast ? (
                <Link href={item.href} className="text-link">
                  {item.label}
                </Link>
              ) : (
                <span className={isLast ? 'text-[rgb(var(--text-muted))]' : undefined}>{item.label}</span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}