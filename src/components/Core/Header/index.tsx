import React from 'react'
import Link from 'next/link'

import Navigation from '../Navigation'
import { Wrapper, Container } from './styled'

interface HeaderProps {
  palette?: string
}

const Header = ({ palette }: HeaderProps) => (
  <Wrapper palette={palette}>
    <Container breakpoint="desktop">
      <h1>
        <Link href="/">Terence Huynh</Link>
      </h1>
      <Navigation />
    </Container>
  </Wrapper>
)

export default Header
