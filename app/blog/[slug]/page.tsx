import { getAllPosts, getPostBySlug } from '@/lib/content'
import { notFound } from 'next/navigation'

type Props = {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  const posts = getAllPosts()

  return posts.map((post: any) => ({
    slug: post.slug,
  }))
}

export default async function PostPage({ params }: Props) {
  const post = await getPostBySlug(params.slug)

  if (!post) {
    notFound()
  }

  return (
    <main>
      <h1>{post.frontmatter.title}</h1>

      <div
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />
    </main>
  )
}
