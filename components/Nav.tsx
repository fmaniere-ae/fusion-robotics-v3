import Link from 'next/link'

type NavItem = {
  slug: string
  title?: string
  navLabel?: string
}

type Props = {
  pages: NavItem[]
}

export default function Nav({ pages }: Props) {
  return (
    <nav>
      <ul>
        {pages.map((page) => (
          <li key={page.slug}>
            <Link href={`/${page.slug}`}>
              {page.navLabel || page.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
