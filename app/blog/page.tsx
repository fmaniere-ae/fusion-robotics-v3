import Link from 'next/link'
import { getAllPosts } from '@/lib/content'

export default async function BlogIndex() {
  const posts = getAllPosts()

  return (
    <main>
      <h1>Blog</h1>

      <ul>
        {posts.map((post: any) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}`}>
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
