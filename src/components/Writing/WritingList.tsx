import React from 'react'
import PropTypes from 'prop-types'
import { generateWritingItems, HeadingLevel } from '../Blog/Common'
import SectionHeading from '../Core/SectionHeading'
import LinkButton from '../LinkButton'
import type { WritingEdge } from '../../lib/content'

interface WritingListProps {
  title?: string
  titleAs?: React.ElementType
  edges: WritingEdge[]
  showLinkButton?: boolean
}

const WritingList = ({
  title,
  titleAs,
  edges,
  showLinkButton,
}: WritingListProps) => {
  return (
    <>
      {title && <SectionHeading text={title} as={titleAs} />}
      {edges.map(
        generateWritingItems({
          headingLevel: HeadingLevel.MEDIUM,
          headingAs: 'h3',
        })
      )}
      {showLinkButton && <LinkButton text="More Writings" to="/writing/" />}
    </>
  )
}

WritingList.propTypes = {
  title: PropTypes.string,
  titleAs: PropTypes.string,
  edges: PropTypes.array,
  showLinkButton: PropTypes.bool,
}

WritingList.defaultProps = {
  showLinkButton: false,
}

export default WritingList
