import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faLaptopCode,
  faPencilAlt,
  faMapMarkerAlt,
  faBars,
  faHeart,
  faVideo,
  faAngleRight,
  faMugHot,
} from '@fortawesome/free-solid-svg-icons'
import {
  faTwitter,
  faInstagram,
  faLinkedinIn,
  faFacebook,
  faTumblr,
  faLastfm,
  faGithub,
  faMastodon,
  faTelegram,
  faMedium,
  faSpeakerDeck,
} from '@fortawesome/free-brands-svg-icons'

const iconMap = {
  'solid-laptop-code': faLaptopCode,
  'solid-pencil-alt': faPencilAlt,
  'solid-map-marker-alt': faMapMarkerAlt,
  'solid-bars': faBars,
  'solid-heart': faHeart,
  'solid-video': faVideo,
  'solid-angle-right': faAngleRight,
  'solid-mug-hot': faMugHot,
  'brand-twitter': faTwitter,
  'brand-instagram': faInstagram,
  'brand-linkedin-in': faLinkedinIn,
  'brand-facebook': faFacebook,
  'brand-tumblr': faTumblr,
  'brand-lastfm': faLastfm,
  'brand-github': faGithub,
  'brand-mastodon': faMastodon,
  'brand-telegram': faTelegram,
  'brand-medium': faMedium,
  'brand-speaker-deck': faSpeakerDeck,
}

export type IconName = keyof typeof iconMap

interface IconProps {
  icon: IconName
  a11yLabel?: string
  className?: string
  color?: string
}

export const Icon = ({ icon, a11yLabel, ...props }: IconProps) => {
  const mapped = iconMap[icon]
  if (!mapped) {
    return null
  }
  return <FontAwesomeIcon icon={mapped} aria-label={a11yLabel} {...props} />
}
