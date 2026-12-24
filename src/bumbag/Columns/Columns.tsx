import React from 'react'
import { styled } from '../styled'

interface ColumnsProps extends React.HTMLAttributes<HTMLDivElement> {
  minBreakpoint?: string
}

const StyledColumns = styled.div`
  display: flex;
  flex-wrap: wrap;
  margin-left: -0.75rem;
  margin-right: -0.75rem;
`

export const Columns = ({
  children,
  ...props
}: ColumnsProps) => (
  <StyledColumns {...props}>{children}</StyledColumns>
)
