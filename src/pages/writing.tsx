import React from 'react'
import PropTypes from 'prop-types'
import { Columns } from 'bumbag/Columns/Columns'
import { Column } from 'bumbag/Columns/Column'

import Layout from '../components/Layout'
import PageBlock from '../components/Core/PageBlock'
import PageHeader from '../components/Core/PageHeader'
import WritingList from '../components/Writing/WritingList'
import BlogCoffee from '../components/Blog/BlogCoffee'
import { getWritingEntries, toWritingEdges } from '../lib/content'
import type { WritingEdge } from '../lib/content'

interface WritingPageProps {
  edges: WritingEdge[]
}

const WritingPage = ({ edges }: WritingPageProps) => {
  return (
    <Layout pageTitle="Writing">
      <PageHeader heading="Writing" />
      <PageBlock>
        <Columns>
          <Column spread={7}>
            <WritingList title="Portfolio" titleAs="h3" edges={edges} />
          </Column>
          <Column spread={4} spreadOffset={1}>
            <BlogCoffee text="Love what I write? Consider giving a tip..." />
          </Column>
        </Columns>
      </PageBlock>
    </Layout>
  )
}

WritingPage.propTypes = {
  edges: PropTypes.array,
}

WritingPage.defaultProps = {
  edges: [],
}

export const getStaticProps = async () => {
  const entries = getWritingEntries()
  return {
    props: {
      edges: toWritingEdges(entries),
    },
  }
}

export default WritingPage
