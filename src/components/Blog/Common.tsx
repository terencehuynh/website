/* eslint-disable react/display-name */
import React from 'react'
import BlogItem from './BlogItem'
import type { BlogEdge, WritingEdge } from '../../lib/content'

export const HeadingLevel = {
  LARGE: 'LARGE',
  MEDIUM: 'MEDIUM',
  SMALL: 'SMALL',
}

interface GenerateItemOptions {
  headingAs?: React.ElementType
  headingLevel: string
  showPostLink?: boolean
}

export const generateWritingItems = ({
  headingAs,
  headingLevel,
}: GenerateItemOptions) => (edge: WritingEdge) => {
  const {
    node: {
      id,
      frontmatter: { title, link, date, source },
    },
  } = edge
  return (
    <BlogItem
      key={id}
      title={title}
      headingAs={headingAs}
      headingLevel={headingLevel}
      link={link}
      metadata={`${date} · ${source}`}
    />
  )
}

export const generateBlogItems = ({
  headingAs,
  headingLevel,
  showPostLink,
}: GenerateItemOptions) => (edge: BlogEdge) => {
  const {
    node: {
      id,
      excerpt,
      fields: { slug },
      frontmatter: { title, summary, date },
    },
  } = edge
  return (
    <BlogItem
      key={id}
      title={title}
      headingAs={headingAs}
      headingLevel={headingLevel}
      link={slug}
      html={summary || excerpt}
      metadata={`${date}`}
      showPostLink={showPostLink}
    />
  )
}
