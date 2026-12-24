import React from 'react'
import { useEffect } from 'react'
import { Provider as BumbagProvider } from 'bumbag/Provider'
import type { AppProps } from 'next/app'

import { theme } from '../theme'
import '../styles/global.css'
import '@fontsource/merriweather/latin-300.css'
import '@fontsource/merriweather/latin-300-italic.css'
import '@fontsource/merriweather/latin-900.css'

const App = ({ Component, pageProps }: AppProps) => {
  useEffect(() => {
    let active = true

    import('fontfaceobserver').then(({ default: FontFaceObserver }) => {
      if (!active) {
        return
      }

      const font = new FontFaceObserver('Merriweather')
      font.load().then(() => {
        document.documentElement.classList.add('fonts-loaded')
      })
    })

    return () => {
      active = false
    }
  }, [])

  return (
    <BumbagProvider theme={theme}>
      <Component {...pageProps} />
    </BumbagProvider>
  )
}

export default App
