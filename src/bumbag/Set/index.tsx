import React from 'react'
import { styled } from '../styled'

interface SetProps extends React.HTMLAttributes<HTMLDivElement> {
  marginTop?: string
}

const StyledSet = styled.div<SetProps>`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: ${(props) => props.marginTop || 0};
`

export const Set = ({ children, ...props }: SetProps) => (
  <StyledSet {...props}>{children}</StyledSet>
)
