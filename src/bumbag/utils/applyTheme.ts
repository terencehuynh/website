import { css, styled } from '../styled'
import type { ComponentType } from 'react'
import type { Interpolation } from 'styled-components'

interface ThemeConfig {
  styles?: {
    base?: Interpolation<any>
  }
}

export const applyTheme = <Props extends Record<string, unknown>>(
  Component: ComponentType<Props> & { Item?: ComponentType<any> },
  config: ThemeConfig = {}
) => {
  const baseStyle = config.styles && config.styles.base
  const WrappedComponent = styled(Component)`
    ${(props) => {
      if (!baseStyle) {
        return ''
      }
      if (typeof baseStyle === 'function') {
        return baseStyle(props)
      }
      return css`
        ${baseStyle}
      `
    }}
  `

  return Object.assign(WrappedComponent, {
    Item: Component.Item ?? (() => null),
  })
}
