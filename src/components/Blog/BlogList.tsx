import React from 'react'
import PropTypes from 'prop-types'
import { generateBlogItems, HeadingLevel } from '../Blog/Common'
import SectionHeading from '../Core/SectionHeading'
import type { BlogEdge } from '../../lib/content'

interface BlogListProps {
  title?: string
  titleAs?: React.ElementType
  edges: BlogEdge[]
}

const BlogList = ({ title, titleAs, edges }: BlogListProps) => {
  return (
    <>
      {title && <SectionHeading text={title} as={titleAs} />}
      {edges.map(
        generateBlogItems({
          headingLevel: HeadingLevel.LARGE,
          headingAs: 'h3',
          showPostLink: true,
        })
      )}
    </>
  )
}

BlogList.propTypes = {
  title: PropTypes.string,
  titleAs: PropTypes.string,
  edges: PropTypes.array,
  showLinkButton: PropTypes.bool,
}

BlogList.defaultProps = {
  showLinkButton: false,
}

export default BlogList
