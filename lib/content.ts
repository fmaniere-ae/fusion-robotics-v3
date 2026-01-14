import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import html from 'remark-html'
import yaml from 'js-yaml'

const CONTENT_DIR = path.join(process.cwd(), 'content')

export async function getPageBySlug(
  collection: string,
  slug: string
) {
  const fullPath = path.join(CONTENT_DIR, collection, `${slug}.md`)
  const fileContents = fs.readFileSync(fullPath, 'utf8')

  const { data, content } = matter(fileContents)

  const processedContent = await remark()
    .use(html)
    .process(content)

  const contentHtml = processedContent.toString()

  return {
    slug,
    frontmatter: data,
    contentHtml,
  }
}

export function getAllSlugs(collection: string) {
  const dirPath = path.join(CONTENT_DIR, collection)
  const filenames = fs.readdirSync(dirPath)

  return filenames
    .filter((name) => name.endsWith('.md'))
    .map((name) => name.replace(/\.md$/, ''))
}

export function getAllPosts() {
  const dirPath = path.join(CONTENT_DIR, 'posts')
  const filenames = fs.readdirSync(dirPath)

  const posts = filenames
    .filter((name) => name.endsWith('.md'))
    .map((name) => {
      const slug = name.replace(/\.md$/, '')
      const fullPath = path.join(dirPath, name)
      const fileContents = fs.readFileSync(fullPath, 'utf8')
      const { data } = matter(fileContents)

      return {
        slug,
        ...data,
      }
    })

  return posts.sort((a: any, b: any) =>
    new Date(b.date).getTime() - new Date(a.date).getTime()
  )
}

export async function getPostBySlug(slug: string) {
  return getPageBySlug('posts', slug)
}

export function getGlobalSettings() {
  const filePath = path.join(
    CONTENT_DIR,
    'settings',
    'global.yml'
  )

  const fileContents = fs.readFileSync(filePath, 'utf8')
  const data = yaml.load(fileContents) as Record<string, any>

  return data
}

export function getPagesForNav() {
  const dirPath = path.join(CONTENT_DIR, 'pages')
  const filenames = fs.readdirSync(dirPath)

  const pages = filenames
    .filter((name) => name.endsWith('.md'))
    .map((name) => {
      const slug = name.replace(/\.md$/, '')
      const fullPath = path.join(dirPath, name)
      const fileContents = fs.readFileSync(fullPath, 'utf8')
      const { data } = matter(fileContents)

      return {
        slug,
        ...data,
      }
    })

  // Exclure home
  return pages.filter((page: any) => page.slug !== 'home')
}
