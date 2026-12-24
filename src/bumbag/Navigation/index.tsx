import React from 'react'

interface NavigationProps extends React.HTMLAttributes<HTMLElement> {
  as?: React.ElementType
  a11yTitle?: string
}

export const Navigation = ({
  children,
  as,
  a11yTitle,
  ...props
}: NavigationProps) => {
  const Element = as || 'nav'
  return (
    <Element aria-label={a11yTitle} {...props}>
      {children}
    </Element>
  )
}
