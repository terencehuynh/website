import React from 'react'
import PropTypes from 'prop-types'
import NextLink from 'next/link'

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  text: string
  to: string
}

const Link = ({ text, to, ...other }: LinkProps) => {
  const internal = /^\/(?!\/)/.test(to)
  if (internal) {
    return (
      <NextLink href={to} {...other}>
        {text}
      </NextLink>
    )
  }

  return (
    <a href={to} {...other}>
      {text}
    </a>
  )
}

Link.propTypes = {
  text: PropTypes.string.isRequired,
  to: PropTypes.string.isRequired,
}

export default Link
