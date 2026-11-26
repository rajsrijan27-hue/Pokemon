import { NavLink } from 'react-router-dom'
import { Compass, Heart, LayoutDashboard, Menu, X, Zap } from 'lucide-react'
import { useState } from 'react'

const links = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/pokedex', label: 'Pokédex', icon: Compass },
  { to: '/favorites', label: 'My collection', icon: Heart },
]

export default function Sidebar({ favoriteCount }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button className="mobile-menu icon-button" onClick={() => setOpen(!open)} aria-label="Toggle menu">
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
      {open && <button className="sidebar-scrim" onClick={() => setOpen(false)} aria-label="Close menu" />}
      <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><Zap size={21} fill="currentColor" /></div>
          <div><strong>poke<span>dex</span></strong><small>EXPLORER</small></div>
        </div>
        <div className="nav-label">MENU</div>
        <nav className="nav-links">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} onClick={() => setOpen(false)} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <Icon size={19} />
              <span>{label}</span>
              {label === 'My collection' && <em>{favoriteCount}</em>}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="trainer-card">
            <div className="trainer-orb">✦</div>
            <strong>Gotta catch 'em all!</strong>
            <p>Your next discovery is just one search away.</p>
          </div>
          <div className="sidebar-foot">POWERED BY <b>POKÉAPI</b></div>
        </div>
      </aside>
    </>
  )
}
