import React from 'react'
import PropTypes from 'prop-types'
import { Heading } from './styled'

interface SectionHeadingProps {
  text: string
  as?: React.ElementType
}

const SectionHeading = ({ text, as = 'h2' }: SectionHeadingProps) => {
  return (
    <Heading as={as}>
      <span>{text}</span>
    </Heading>
  )
}

SectionHeading.propTypes = {
  text: PropTypes.string,
  as: PropTypes.string,
}

export default SectionHeading
