import { css } from '../styled'
import { theme } from '../../theme'
import type { Interpolation } from 'styled-components'

const colors = {
  ...theme.palette,
  danger: '#d32f2f',
  white800: '#e5e9ef',
  white900: '#dbe1ea',
  text100: '#7d8fa2',
}

const queries = {
  'min-tablet': '(min-width: 768px)',
  'max-tablet': '(max-width: 767px)',
  'min-desktop': '(min-width: 1024px)',
  'max-desktop': '(max-width: 1023px)',
  'min-widescreen': '(min-width: 1440px)',
}

const majorUnit = 0.5

const parseSpaceToken = (token: number | string): number => {
  if (typeof token === 'number') {
    return token * majorUnit
  }

  if (typeof token === 'string') {
    const match = token.match(/^major-(\d+)$/)
    if (match) {
      return Number(match[1]) * majorUnit
    }
  }

  return 0
}

export const breakpoint = (
  name: keyof typeof queries,
  styles: Interpolation<any>
) => (props: any) => {
  const query = queries[name]
  if (!query) {
    return typeof styles === 'function' ? styles(props) : styles
  }
  const value = typeof styles === 'function' ? styles(props) : styles
  return css`
    @media ${query} {
      ${value}
    }
  `
}

export const space = (value: number | string, _unit?: string) =>
  parseSpaceToken(value)

export const palette = (token: string) => {
  const getter = (_props?: unknown): string =>
    colors[token as keyof typeof colors] || token
  getter.toString = getter
  return getter
}
