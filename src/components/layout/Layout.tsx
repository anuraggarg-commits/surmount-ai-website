import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import './layout.css'

export function Layout() {
  const { pathname } = useLocation()

  // Reset scroll position on every route change.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="layout">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  )
}
