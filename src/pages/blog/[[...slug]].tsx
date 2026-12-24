import React from 'react'
import PropTypes from 'prop-types'
import { styled } from 'bumbag/styled'
import { Columns } from 'bumbag/Columns/Columns'
import { Column } from 'bumbag/Columns/Column'

import Layout from '../../components/Layout'
import PageBlock from '../../components/Core/PageBlock'
import BlogHeader from '../../components/Blog/BlogHeader'
import BlogCoffee from '../../components/Blog/BlogCoffee'
import BlogList from '../../components/Blog/BlogList'
import ArticleContent from '../../components/Blog/ArticleContent'
import ArticleHeader from '../../components/Blog/ArticleHeader'
import type { GetStaticPaths, GetStaticProps } from 'next'
import {
  getBlogPage,
  getBlogPostBySlugSegment,
  getBlogPosts,
  getBlogTotalPages,
  toBlogEdges,
} from '../../lib/content'
import type { BlogEdge, BlogPost } from '../../lib/content'

const ArticleFooter = styled.footer`
  max-width: 680px;
  margin: 0 auto;
`

type BlogPageProps =
  | {
      pageType: 'post'
      post: BlogPost
    }
  | {
      pageType: 'archive'
      sectionTitle: string
      edges: BlogEdge[]
    }

const BlogPage = (props: BlogPageProps) => {
  const { pageType } = props
  if (pageType === 'post') {
    const { post } = props
    return (
      <Layout
        isBlogPost={true}
        pageTitle={post.title}
        description={post.summary}
        ogImageUrl={post.ogImageUrl}
      >
        <BlogHeader />
        <PageBlock as="article" xl>
          <ArticleHeader>
            <h1>{post.title}</h1>
            <p>{post.date}</p>
          </ArticleHeader>
          <ArticleContent dangerouslySetInnerHTML={{ __html: post.html }} />
          <ArticleFooter>{post.showCoffee && <BlogCoffee />}</ArticleFooter>
        </PageBlock>
      </Layout>
    )
  }

  const { sectionTitle, edges } = props
  return (
    <Layout pageTitle="Blog" description="terence huynh dot com slash blog">
      <BlogHeader />
      <PageBlock>
        <Columns>
          <Column spread={7}>
            <BlogList title={sectionTitle} edges={edges} />
          </Column>
          <Column spread={4} spreadOffset={1}>
            <BlogCoffee
              invert={true}
              text="Enjoy reading my blog? Consider leaving a tip..."
            />
          </Column>
        </Columns>
      </PageBlock>
    </Layout>
  )
}

BlogPage.propTypes = {
  pageType: PropTypes.oneOf(['archive', 'post']).isRequired,
  sectionTitle: PropTypes.string,
  edges: PropTypes.array,
  post: PropTypes.shape({
    title: PropTypes.string,
    summary: PropTypes.string,
    date: PropTypes.string,
    html: PropTypes.string,
    showCoffee: PropTypes.bool,
    ogImageUrl: PropTypes.string,
  }),
}

export const getStaticPaths: GetStaticPaths = async () => {
  const [posts, totalPages] = await Promise.all([
    getBlogPosts(),
    getBlogTotalPages(),
  ])
  const paths: Array<{ params: { slug: string[] } }> = [
    { params: { slug: [] } },
  ]

  posts.forEach((post) => {
    paths.push({ params: { slug: [post.slugSegment] } })
  })

  for (let pageNumber = 2; pageNumber <= totalPages; pageNumber += 1) {
    paths.push({ params: { slug: [String(pageNumber)] } })
  }

  return { paths, fallback: false }
}

export const getStaticProps: GetStaticProps<BlogPageProps> = async ({
  params,
}) => {
  const slugParam = params?.slug
  const slugSegments = Array.isArray(slugParam)
    ? slugParam
    : slugParam
      ? [slugParam]
      : []

  if (slugSegments.length === 0) {
    const { posts } = await getBlogPage(1)
    return {
      props: {
        pageType: 'archive' as const,
        sectionTitle: 'Latest Posts',
        edges: toBlogEdges(posts),
      },
    }
  }

  if (slugSegments.length === 1 && /^\d+$/.test(slugSegments[0])) {
    const pageNumber = Number(slugSegments[0])
    const { posts, totalPages } = await getBlogPage(pageNumber)
    if (pageNumber < 2 || pageNumber > totalPages) {
      return { notFound: true }
    }
    return {
      props: {
        pageType: 'archive' as const,
        sectionTitle: 'Previous Posts',
        edges: toBlogEdges(posts),
      },
    }
  }

  if (slugSegments.length === 1) {
    const post = await getBlogPostBySlugSegment(slugSegments[0])
    if (!post) {
      return { notFound: true }
    }
    return {
      props: {
        pageType: 'post' as const,
        post,
      },
    }
  }

  return { notFound: true }
}

export default BlogPage
