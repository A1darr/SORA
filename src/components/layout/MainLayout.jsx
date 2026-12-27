import { useEffect, useState } from 'react'
import { Outlet, Link, useLocation } from 'react-router-dom'
import { animate } from 'animejs'
import Header, { Logo } from './Header'
import { Layout, Container } from '../common/UI'
import { useTheme } from '../../context/ThemeContext'
function Footer({ copyrightText, socialLinks }) {
  const { dark } = useTheme()
  return (
    <footer className={dark ? 'night' : ''}>
      <Logo src="sun.svg" altText="" width={28} height={28} />
      <span>{copyrightText}</span>
      <Link to="/users">Сообщество</Link>
      <Link to="/whitepace">Whitepace</Link>
      {socialLinks.map((s) => (
        <a key={s.platform} href={s.url} aria-label={s.platform}>
          {s.icon}
        </a>
      ))}
    </footer>
  )
}
function Progress() {
  const [width, setWidth] = useState(0)
  useEffect(() => {
    function update() {
      setWidth(
        (100 * window.scrollY) / Math.max(1, document.documentElement.scrollHeight - innerHeight),
      )
    }
    window.addEventListener('scroll', update)
    return () => window.removeEventListener('scroll', update)
  }, [])
  return <div className="progress" style={{ width: width + '%' }} />
}
export default function MainLayout() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title =
      (document.querySelector('h1')?.textContent || 'Японская канцелярия') + ' · SORA'
    if (
      document.querySelector('main h1') &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      const animation = animate('main h1', {
        translateY: [10, 0],
        opacity: [0.45, 1],
        duration: 420,
      })
      return () => animation.cancel()
    }
  }, [pathname])
  return (
    <Container>
      <Progress />
      <Layout
        header={<Header />}
        footer={
          <Footer
            copyrightText="© 2026 SORA"
            socialLinks={[
              {
                platform: 'Поделиться в Telegram',
                icon: 'Telegram ↗',
                url: 'https://t.me/share/url?url=' + encodeURIComponent(location.href),
              },
            ]}
          />
        }
      >
        <Outlet />
      </Layout>
    </Container>
  )
}
