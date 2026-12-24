import React from 'react'
import PropTypes from 'prop-types'
import NextLink from 'next/link'
import { Icon } from 'bumbag/Icon'
import { StyledLink } from './styled'

interface LinkButtonProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  text: string
  to: string
  invert?: boolean
  palette?: string
}

const LinkButton = ({
  text,
  to,
  invert = false,
  ...other
}: LinkButtonProps) => {
  const internal = /^\/(?!\/)/.test(to)
  const props = { invert, ...other }

  if (internal) {
    return (
      <NextLink href={to} passHref legacyBehavior>
        <StyledLink {...props}>
          {text} <Icon icon="solid-angle-right" />
        </StyledLink>
      </NextLink>
    )
  }

  return (
    <StyledLink href={to} {...props}>
      {text} <Icon icon="solid-angle-right" />
    </StyledLink>
  )
}

LinkButton.propTypes = {
  text: PropTypes.string.isRequired,
  to: PropTypes.string.isRequired,
  palette: PropTypes.string,
  invert: PropTypes.bool,
}

LinkButton.defaultProps = {
  invert: false,
  palette: 'primary',
}

export default LinkButton
