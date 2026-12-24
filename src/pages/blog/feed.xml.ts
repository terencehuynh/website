import { generateFeedXml } from '../../lib/feed'
import type { GetServerSideProps } from 'next'

const FeedPage = () => null

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const xml = await generateFeedXml({ summaryOnly: true })
  res.setHeader('Content-Type', 'text/xml')
  res.write(xml)
  res.end()
  return { props: {} }
}

export default FeedPage
