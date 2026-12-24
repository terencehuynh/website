import React from 'react'
import Link from 'next/link'
import { BgWrap, HeroLine, HeroContainer } from './styled'

const Hero = () => (
  <BgWrap>
    <HeroContainer breakpoint="desktop">
      <HeroLine>
        My name is <Link href="/about">Terence Huynh</Link> and{' '}
      </HeroLine>
      <HeroLine>
        I am a <Link href="/about">Software Engineer</Link>{' '}
      </HeroLine>
      <HeroLine>
        and <Link href="/writing">Tech Blogger</Link>{' '}
      </HeroLine>
      <HeroLine>
        from <a href="https://www.visitmelbourne.com/">Melbourne, Australia</a>
      </HeroLine>
    </HeroContainer>
  </BgWrap>
)

export default Hero
