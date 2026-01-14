import { getPageBySlug } from '@/lib/content'

export default async function HomePage() {
  const page = await getPageBySlug('pages', 'home')

  return (
    <main>
      <h1>{page.frontmatter.title}</h1>

      <div
        dangerouslySetInnerHTML={{ __html: page.contentHtml }}
      />
    </main>
  )
}
