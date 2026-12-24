import React from 'react'
import { css, styled } from '../styled'

interface ListProps extends React.HTMLAttributes<HTMLUListElement> {
  orientation?: 'horizontal' | 'vertical'
}

const StyledList = styled.ul<ListProps>`
  list-style: none;
  margin: 0 0 1rem;
  padding: 0;

  ${(props) =>
    props.orientation === 'horizontal' &&
    css`
      display: flex;
      gap: 0.75rem;
      align-items: center;
    `}
`

const ListRoot = ({ children, ...props }: ListProps) => (
  <StyledList {...props}>{children}</StyledList>
)

const ListItem = ({
  children,
  ...props
}: React.LiHTMLAttributes<HTMLLIElement>) => <li {...props}>{children}</li>

const List = Object.assign(ListRoot, { Item: ListItem })

export { List }
