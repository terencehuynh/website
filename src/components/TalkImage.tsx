import React from 'react'
import Image from 'next/image'

interface ImageProps {
  filename: string
  alt: string
}

const TalkImage = ({ filename, alt }: ImageProps) => {
  if (!filename) {
    return null
  }

  return (
    <Image
      src={`/assets/${filename}`}
      alt={alt}
      width={1200}
      height={800}
      style={{ display: 'block', width: '100%', height: 'auto' }}
      loading="lazy"
    />
  )
}

export default TalkImage
