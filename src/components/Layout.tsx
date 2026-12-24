import React from 'react'
import Head from 'next/head'
import PropTypes from 'prop-types'

import Header from './Core/Header'
import Footer from './Core/Footer'

import { generateMeta } from '../utils/helmet'
import { siteMetadata } from '../config/site'
import type { MetaTag } from '../utils/helmet'

interface LayoutProps {
  children: React.ReactNode
  pageTitle?: string
  description?: string
  showHeader?: boolean
  palette?: string
  isBlogPost?: boolean
  ogImageUrl?: string
  keywords?: string[]
  meta?: MetaTag[]
}

const Layout = (props: LayoutProps) => {
  const {
    children,
    pageTitle,
    description,
    showHeader,
    palette,
    isBlogPost = false,
    ...meta
  } = props
  const metaDescription = description || siteMetadata.description
  const title = pageTitle
    ? `${pageTitle} | ${siteMetadata.title}`
    : siteMetadata.title
  const metaTags = generateMeta({
    siteUrl: siteMetadata.siteUrl,
    metaDescription,
    title,
    author: siteMetadata.author,
    isBlogPost,
    ...meta,
  })

  return (
    <>
      <Head>
        <title>{title}</title>
        {metaTags.map((tag) => {
          const key = `${tag.name || tag.property}-${tag.content}`
          if (tag.name) {
            return <meta key={key} name={tag.name} content={tag.content} />
          }
          return <meta key={key} property={tag.property} content={tag.content} />
        })}
      </Head>
      {showHeader && <Header palette={palette} />}
      {children}
      <Footer />
    </>
  )
}

Layout.propTypes = {
  children: PropTypes.node.isRequired,
  description: PropTypes.string,
  meta: PropTypes.array,
  keywords: PropTypes.arrayOf(PropTypes.string),
  pageTitle: PropTypes.string,
  showHeader: PropTypes.bool,
  palette: PropTypes.string,
}

Layout.defaultProps = {
  meta: [],
  keywords: [],
  showHeader: true,
}

export default Layout
