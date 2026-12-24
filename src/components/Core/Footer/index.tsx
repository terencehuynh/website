import React from 'react'
import { Container } from 'bumbag/Container'
import { Icon } from 'bumbag/Icon'
import { Link } from 'bumbag/Link'
import FooterSocial from './FooterSocial'
import { FooterSection, FooterParagraph } from './styled'

const Footer = () => (
  <FooterSection>
    <Container breakpoint="desktop">
      <FooterSocial />
      <FooterParagraph>
        &copy; 2021 Terence Huynh. All Rights Reserved.
      </FooterParagraph>
      <FooterParagraph>
        Made with <Icon a11yLabel="love" icon="solid-heart" color="#e53935" />{' '}
        in Melbourne, Australia
      </FooterParagraph>
      <FooterParagraph>
        Built with <Link href="https://styled-components.com/">styled-components</Link> and{' '}
        <Link href="https://nextjs.org/">Next.js</Link>
      </FooterParagraph>
    </Container>
  </FooterSection>
)

export default Footer
