import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import remarkHtml from 'remark-html'

const BLOG_DIRECTORY = path.join(process.cwd(), 'content', 'blog')
const WRITING_DIRECTORY = path.join(process.cwd(), 'content', 'writing')
const BLOG_PAGE_SIZE = 10

interface BlogFrontmatter {
  title: string
  summary?: string
  date: Date | string
  showCoffee?: boolean
  featured?: string
}

interface WritingFrontmatter {
  title: string
  date: Date | string
  link: string
  source: string
}

export interface BlogPost {
  id: string
  slugSegment: string
  slug: string
  title: string
  summary?: string
  date: string
  rawDate: string
  showCoffee: boolean
  featuredImage?: string
  ogImageUrl?: string
  excerpt: string
  html: string
}

export interface WritingEntry {
  id: string
  title: string
  date: string
  rawDate: string
  link: string
  source: string
}

export interface BlogEdge {
  node: {
    id: string
    fields: { slug: string }
    excerpt: string
    frontmatter: Pick<BlogPost, 'date' | 'summary' | 'title'>
  }
}

export interface WritingEdge {
  node: {
    id: string
    frontmatter: Pick<WritingEntry, 'date' | 'link' | 'source' | 'title'>
  }
}

const formatDate = (dateValue: Date | string): string => {
  const parsedDate = new Date(dateValue)
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(parsedDate)
}

const normalizeDateValue = (dateValue: Date | string): string => {
  if (dateValue instanceof Date) {
    return dateValue.toISOString()
  }
  return String(dateValue)
}

const toPlainText = (content: string): string =>
  content
    .replace(/!\[[^\]]*]\([^)]+\)/g, ' ')
    .replace(/\[[^\]]+]\([^)]+\)/g, '$1')
    .replace(/[#>*_`~|-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

const createExcerpt = (content: string, maxLength = 200): string => {
  const plainText = toPlainText(content)
  if (plainText.length <= maxLength) {
    return plainText
  }
  const reduced = plainText.slice(0, maxLength)
  const lastSpace = reduced.lastIndexOf(' ')
  return reduced.slice(0, lastSpace > 0 ? lastSpace : maxLength)
}

const transformCustomBlocks = (content: string): string =>
  content.replace(
    /\[\[credits\]\]\s*\n\|\s?([^\n]+)\n?/g,
    '\n<div class="credits">\n\n$1\n\n</div>\n\n'
  )

const renderMarkdown = async (content: string): Promise<string> => {
  const transformed = transformCustomBlocks(content)
  const rendered = await remark().use(remarkHtml, { sanitize: false }).process(
    transformed
  )
  return rendered.toString()
}

const getBlogDirectories = () => {
  if (!fs.existsSync(BLOG_DIRECTORY)) {
    return []
  }

  return fs
    .readdirSync(BLOG_DIRECTORY, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
}

const toBlogPost = async (directoryName: string): Promise<BlogPost> => {
  const fullPath = path.join(BLOG_DIRECTORY, directoryName, 'index.md')
  const fileContents = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(fileContents)
  const frontmatter = data as BlogFrontmatter
  const html = await renderMarkdown(content)

  return {
    id: directoryName,
    slugSegment: directoryName,
    slug: `/blog/${directoryName}/`,
    title: frontmatter.title,
    summary: frontmatter.summary,
    date: formatDate(frontmatter.date),
    rawDate: normalizeDateValue(frontmatter.date),
    showCoffee: Boolean(frontmatter.showCoffee),
    featuredImage: frontmatter.featured,
    ogImageUrl: frontmatter.featured
      ? `/blog/${directoryName}/${frontmatter.featured}`
      : undefined,
    excerpt: createExcerpt(content),
    html,
  }
}

export const getBlogPosts = async (): Promise<BlogPost[]> => {
  const posts = await Promise.all(getBlogDirectories().map(toBlogPost))
  return posts.sort(
    (a, b) => new Date(b.rawDate).getTime() - new Date(a.rawDate).getTime()
  )
}

export const getBlogPostBySlugSegment = async (
  slugSegment: string
): Promise<BlogPost | null> => {
  const posts = await getBlogPosts()
  return posts.find((post) => post.slugSegment === slugSegment) || null
}

export const getBlogTotalPages = async (): Promise<number> => {
  const posts = await getBlogPosts()
  return Math.max(1, Math.ceil(posts.length / BLOG_PAGE_SIZE))
}

export const getBlogPage = async (pageNumber: number) => {
  const posts = await getBlogPosts()
  const start = (pageNumber - 1) * BLOG_PAGE_SIZE
  const end = start + BLOG_PAGE_SIZE
  return {
    posts: posts.slice(start, end),
    totalPages: Math.max(1, Math.ceil(posts.length / BLOG_PAGE_SIZE)),
  }
}

const getWritingFiles = () => {
  if (!fs.existsSync(WRITING_DIRECTORY)) {
    return []
  }

  return fs
    .readdirSync(WRITING_DIRECTORY)
    .filter((filename) => filename.endsWith('.md'))
}

export const getWritingEntries = (): WritingEntry[] => {
  return getWritingFiles()
    .map((filename) => {
      const fullPath = path.join(WRITING_DIRECTORY, filename)
      const fileContents = fs.readFileSync(fullPath, 'utf8')
      const { data } = matter(fileContents)
      const frontmatter = data as WritingFrontmatter

      return {
        id: filename,
        title: frontmatter.title,
        date: formatDate(frontmatter.date),
        rawDate: normalizeDateValue(frontmatter.date),
        link: frontmatter.link,
        source: frontmatter.source,
      }
    })
    .sort(
      (a, b) => new Date(b.rawDate).getTime() - new Date(a.rawDate).getTime()
    )
}

export const toBlogEdges = (posts: BlogPost[]): BlogEdge[] =>
  posts.map((post) => ({
    node: {
      id: post.id,
      fields: { slug: post.slug },
      excerpt: post.excerpt,
      frontmatter: {
        date: post.date,
        summary: post.summary,
        title: post.title,
      },
    },
  }))

export const toWritingEdges = (entries: WritingEntry[]): WritingEdge[] =>
  entries.map((entry) => ({
    node: {
      id: entry.id,
      frontmatter: {
        date: entry.date,
        link: entry.link,
        source: entry.source,
        title: entry.title,
      },
    },
  }))
