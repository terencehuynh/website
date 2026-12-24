import React from 'react'

import Layout from '../components/Layout'
import PageBlock from '../components/Core/PageBlock'
import PageHeader from '../components/Core/PageHeader'
import Card from '../components/Card'
import Grid from '../components/Grid'
import Image from '../components/TalkImage'

import data from '../data/talks.json'
import type { Media } from '../components/Card/MediaListing'

interface Talk {
  image: string
  imageCredit?: string
  title: string
  date: string
  conference?: string
  description: string
  media?: Media
}

const renderTalks = (event: Talk, index: number) => {
  return (
    <Card.Card key={index}>
      <Card.ImageBox>
        <Image filename={event.image} alt={event.title} />
        {event.imageCredit && (
          <Card.ImageCredit>Image Credit: {event.imageCredit}</Card.ImageCredit>
        )}
      </Card.ImageBox>
      <Card.Title as="h5"> {event.title}</Card.Title>
      <Card.Metadata>
        {event.date}
        {event.conference ? ` · ${event.conference}` : ''}
      </Card.Metadata>
      <Card.Description>{event.description}</Card.Description>
      <Card.MediaListing media={event.media} />
    </Card.Card>
  )
}

const TalksPage = () => (
  <Layout pageTitle="Talks">
    <PageHeader heading="Talks" />
    <PageBlock>
      <Grid columns={3} desktopColumns={2}>
        {data.map(renderTalks)}
      </Grid>
    </PageBlock>
  </Layout>
)

export default TalksPage
