import { getAllSlugs, getPageBySlug } from '@/lib/content'
import { notFound } from 'next/navigation'

type Props = {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  const slugs = getAllSlugs('pages')

  return slugs
    .filter((slug) => slug !== 'home')
    .map((slug) => ({ slug }))
}

export default async function Page({ params }: Props) {
  if (params.slug === 'home') {
    notFound()
  }

  const page = await getPageBySlug('pages', params.slug)

  return (
    <main>
      <h1>{page.frontmatter.title}</h1>

      <div
        dangerouslySetInnerHTML={{ __html: page.contentHtml }}
      />
    </main>
  )
}
