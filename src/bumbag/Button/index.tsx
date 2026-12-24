import React from 'react'
import { css, styled } from '../styled'

interface StyledButtonProps {
  size?: 'small' | 'medium' | 'large'
  variant?: string
}

const StyledButton = styled.button<StyledButtonProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  border: 1px solid #1f6bc1;
  background: #1f6bc1;
  color: #fff;
  border-radius: 4px;
  padding: ${(props) => (props.size === 'small' ? '0.35rem 0.65rem' : '0.5rem 1rem')};
  text-decoration: none;
  font-size: 0.9rem;
  cursor: pointer;

  ${(props) =>
    props.variant === 'link' &&
    css`
      border: 0;
      background: transparent;
      color: inherit;
      padding: 0;
    `}
`

interface ButtonProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement>,
    StyledButtonProps {
  use?: 'a' | 'button'
  palette?: string
  iconBefore?: string
  active?: boolean
}

export const Button = ({ children, use, ...props }: ButtonProps) => {
  const as: 'a' | 'button' = use === 'a' ? 'a' : 'button'
  return (
    <StyledButton as={as} {...props}>
      {children}
    </StyledButton>
  )
}
