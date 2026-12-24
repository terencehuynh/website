import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { Nav, NavList, NavLink, Button, Icon } from './styled'

const NavItems = [
  { title: 'About', to: '/about/' },
  { title: 'Talks', to: '/talks/' },
  { title: 'Writing', to: '/writing/' },
  { title: 'Blog', to: '/blog/', partiallyActive: true },
  { title: 'Contact', to: '/contact/' },
]

const MainNavigation = () => {
  const router = useRouter()
  const [active, setActive] = useState(false)

  const onClick = () => {
    setActive(!active)
  }

  return (
    <React.Fragment>
      <Button onClick={onClick} active={active}>
        <Icon icon="solid-bars" />
      </Button>
      <Nav aria-label="Main Navigation" active={active}>
        <NavList>
          {NavItems.map((item) => {
            return (
              <NavList.Item key={item.title}>
                <Link href={item.to} passHref legacyBehavior>
                  <NavLink
                    className={
                      item.partiallyActive
                        ? router.asPath.startsWith(item.to)
                          ? 'current'
                          : undefined
                        : router.asPath === item.to
                          ? 'current'
                          : undefined
                    }
                  >
                    {item.title}
                  </NavLink>
                </Link>
              </NavList.Item>
            )
          })}
        </NavList>
      </Nav>
    </React.Fragment>
  )
}

export default MainNavigation
