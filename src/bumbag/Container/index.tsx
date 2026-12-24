import React from 'react'
import { styled } from '../styled'

const BREAKPOINTS = {
  desktop: '1100px',
  tablet: '768px',
}

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  breakpoint?: keyof typeof BREAKPOINTS
  as?: React.ElementType
}

const StyledContainer = styled.div<ContainerProps>`
  width: 100%;
  margin: 0 auto;
  padding: 0 1rem;
  box-sizing: border-box;
  max-width: ${(props) =>
    (props.breakpoint && BREAKPOINTS[props.breakpoint]) || '1100px'};
`

export const Container = ({ children, ...props }: ContainerProps) => (
  <StyledContainer {...props}>{children}</StyledContainer>
)
