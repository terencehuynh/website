import React from 'react'
import { css, styled } from '../styled'

interface ColumnProps extends React.HTMLAttributes<HTMLDivElement> {
  spread?: number
  spreadOffset?: number
  spreadTablet?: number
}

const width = (spread?: number) => `${(Number(spread || 12) / 12) * 100}%`
const offset = (spread?: number) => `${(Number(spread || 0) / 12) * 100}%`

const StyledColumn = styled.div<ColumnProps>`
  width: 100%;
  padding-left: 0.75rem;
  padding-right: 0.75rem;
  box-sizing: border-box;

  ${(props) =>
    (props.spread || props.spreadOffset) &&
    css`
      @media (min-width: 1024px) {
        width: ${width(props.spread)};
        margin-left: ${offset(props.spreadOffset)};
      }
    `}

  ${(props) =>
    props.spreadTablet &&
    css`
      @media (max-width: 1023px) {
        width: ${width(props.spreadTablet)};
      }
    `}
`

export const Column = ({ children, ...props }: ColumnProps) => (
  <StyledColumn {...props}>{children}</StyledColumn>
)
