import { styled, css } from 'bumbag/styled'
import { palette } from 'bumbag/utils/theme'

interface StyledLinkProps {
  palette?: string
  invert?: boolean
}

export const StyledLink = styled.a<StyledLinkProps>`
  text-decoration: none;
  color: ${(props) => palette(props.palette || 'primary')};
  transition: all 0.08s ease-in-out;
  font-weight: bold;
  text-transform: uppercase;
  border-radius: 4px;
  border: 1px solid ${(props) => palette(props.palette || 'primary')};
  padding: 5px 7px;
  display: inline-flex;
  align-items: center;
  font-size: 0.875rem;

  svg {
    margin-left: 4px;
    transition: all 0.08s ease-in-out;
  }

  &:hover {
    background-color: ${(props) => palette(props.palette || 'primary')};
    color: white;

    svg {
      margin-left: 10px;
    }
  }

  ${(props) =>
    props.invert &&
    css`
      color: white;
      border-color: white;

      &:hover {
        color: ${palette(props.palette || 'primary')(props)};
        background-color: white;
      }
    `}
`
