import React from 'react'
import PropTypes from 'prop-types'
import { Columns } from 'bumbag/Columns/Columns'
import { Column } from 'bumbag/Columns/Column'

import Layout from '../components/Layout'
import PageBlock from '../components/Core/PageBlock'
import HomepageHero from '../components/Homepage/Hero'
import WritingList from '../components/Writing/WritingList'
import BlogList from '../components/Blog/BlogList'
import {
  getBlogPage,
  getWritingEntries,
  toBlogEdges,
  toWritingEdges,
} from '../lib/content'
import type { BlogEdge, WritingEdge } from '../lib/content'

interface IndexPageProps {
  writings: WritingEdge[]
  blogs: BlogEdge[]
}

const IndexPage = ({ writings, blogs }: IndexPageProps) => (
  <Layout>
    <HomepageHero />
    <PageBlock>
      <Columns>
        <Column spread={7}>
          <BlogList title="Latest Blog Posts" edges={blogs} />
        </Column>
        <Column spread={4} spreadOffset={1}>
          <WritingList title="Latest Writings" showLinkButton={true} edges={writings} />
        </Column>
      </Columns>
    </PageBlock>
  </Layout>
)

IndexPage.propTypes = {
  writings: PropTypes.array,
  blogs: PropTypes.array,
}

IndexPage.defaultProps = {
  writings: [],
  blogs: [],
}

export const getStaticProps = async () => {
  const [{ posts }, writingEntries] = await Promise.all([
    getBlogPage(1),
    getWritingEntries(),
  ])

  return {
    props: {
      blogs: toBlogEdges(posts.slice(0, 3)),
      writings: toWritingEdges(writingEntries.slice(0, 3)),
    },
  }
}

export default IndexPage
