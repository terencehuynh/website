import { getBlogPosts } from './content'
import { siteMetadata } from '../config/site'

const escapeXml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')

export const generateFeedXml = async ({
  summaryOnly,
}: {
  summaryOnly: boolean
}): Promise<string> => {
  const posts = await getBlogPosts()
  const items = posts
    .map((post) => {
      const postUrl = `${siteMetadata.siteUrl}${post.slug.replace(/^\/+/, '')}`
      const description = summaryOnly
        ? `<p>${escapeXml(post.summary || post.excerpt || '')}</p><p><a href="${postUrl}">Read More</a></p>`
        : post.html

      return `
        <item>
          <title>${escapeXml(post.title)}</title>
          <link>${postUrl}</link>
          <guid>${postUrl}</guid>
          <pubDate>${new Date(post.rawDate).toUTCString()}</pubDate>
          <description>${escapeXml(post.summary || post.excerpt || '')}</description>
          <content:encoded><![CDATA[${description}]]></content:encoded>
        </item>
      `
    })
    .join('')

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>${escapeXml(siteMetadata.title)}</title>
    <description>${escapeXml(siteMetadata.description)}</description>
    <link>${siteMetadata.siteUrl}</link>
    ${items}
  </channel>
</rss>`
}
