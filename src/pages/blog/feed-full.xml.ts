import { generateFeedXml } from '../../lib/feed'
import type { GetServerSideProps } from 'next'

const FullFeedPage = () => null

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const xml = await generateFeedXml({ summaryOnly: false })
  res.setHeader('Content-Type', 'text/xml')
  res.write(xml)
  res.end()
  return { props: {} }
}

export default FullFeedPage
