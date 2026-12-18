import { NavLink, Outlet } from 'react-router';

export function Layout() {
  return (
    <div className="app-layout">
      <header className="app-header">
        <h1>Character Catalog</h1>
        <nav className="app-nav">
          <NavLink
            to="/characters"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Characters
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            About
          </NavLink>
        </nav>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
}
