import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { CartToast } from '../ui/CartToast'
import { Container } from '../ui/Container'

// Shared application layout with automatic scroll-to-top on route change and cart toast notifications.
export function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="min-h-screen bg-velvety-cream text-velvety-ink flex flex-col transition-colors">
      <Header />
      <main className="flex-1 py-8">
        <Container>
          <Outlet />
        </Container>
      </main>
      <CartToast />
      <Footer />
    </div>
  )
}
