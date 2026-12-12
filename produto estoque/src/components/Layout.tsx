import { NavLink, Outlet } from 'react-router-dom'
import ThemeSelector from './ThemeSelector'

export default function Layout() {
  return (
    <>
      <header className="header">
        <div className="container header__inner">
          <span className="header__title">Produtos em Estoque</span>
          <nav className="nav">
            <NavLink to="/" end>
              Produtos
            </NavLink>
            <NavLink to="/produtos/novo">Novo produto</NavLink>
          </nav>
          <ThemeSelector />
        </div>
      </header>
      <main className="container main">
        <Outlet />
      </main>
    </>
  )
}
