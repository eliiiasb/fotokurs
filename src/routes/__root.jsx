import { createRootRoute, HeadContent, Outlet, useRouterState } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createRootRoute({
  component: Layout,
  head: () => ({ meta: [{ title: 'Fotoworkshopen' }] }),
  notFoundComponent: () => <h1>Sidan finns inte</h1>,
})

function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const isAdmin = useRouterState({
    select: (state) => state.location.pathname === '/admin',
  })

  return (
    <div className={isAdmin ? 'site site--admin' : 'site'}>
      <HeadContent />
      <header className={isAdmin ? 'site-header site-header--admin' : 'site-header'}>
        <a className="site-logo" href="/">Ljusrum</a>
        {isAdmin ? (
          <div className="admin-header">
            <p className="admin-header__greeting">Välkommen Admin!</p>
            <a className="primary-navigation__button" href="/">Bokningssidan</a>
          </div>
        ) : (
          <>
            <button
              className="menu-toggle"
              type="button"
              aria-expanded={menuOpen}
              aria-controls="primary-navigation"
              aria-label={menuOpen ? 'Stäng meny' : 'Öppna meny'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span />
              <span />
              <span />
            </button>
            <nav
              id="primary-navigation"
              className={menuOpen ? 'primary-navigation primary-navigation--open' : 'primary-navigation'}
              aria-label="Huvudmeny"
            >
              <a href="#om-oss">Om oss</a>
              <a href="/admin">Admin</a>
              <a className="primary-navigation__button" href="#boka">Boka</a>
            </nav>
          </>
        )}
      </header>
      <main><Outlet /></main>
      <footer id="om-oss" className={isAdmin ? 'site-footer site-footer--admin' : 'site-footer'}>
        <div>
          <p className="site-footer__about">Om oss</p>
          <div className="site-footer__details">
            <p>070 101 10 10</p>
            <p>Adressvägen 1</p>
          </div>
          <p className="site-footer__logo">Ljusrum</p>
        </div>
      </footer>
    </div>
  )
}
