import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Bell, Github, Search } from 'lucide-react'
import Sidebar from './components/Sidebar'
import Home from './pages/Home'
import Pokedex from './pages/Pokedex'
import Favorites from './pages/Favorites'
import { useFavorites } from './hooks/useFavorites'

export default function App() {
  const { favorites, toggleFavorite, isFavorite } = useFavorites()
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])

  return (
    <div className="app-shell">
      <Sidebar favoriteCount={favorites.length} />
      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb"><span>POKÉDEX EXPLORER</span><i>/</i><b>{location.pathname === '/' ? 'Overview' : location.pathname === '/favorites' ? 'My collection' : 'Pokédex'}</b></div>
          <div className="topbar-actions">
            <div className="status-pill"><span className="live-dot"/> API CONNECTED</div>
            <a className="icon-button github-link" href="https://github.com/PokeAPI/pokeapi" target="_blank" rel="noreferrer" aria-label="PokéAPI GitHub"><Github size={18}/></a>
          </div>
        </header>
        <div className="page-content">
          <Routes>
            <Route path="/" element={<Home favorites={favorites} toggleFavorite={toggleFavorite} isFavorite={isFavorite}/>} />
            <Route path="/pokedex" element={<Pokedex toggleFavorite={toggleFavorite} isFavorite={isFavorite}/>} />
            <Route path="/favorites" element={<Favorites favorites={favorites} toggleFavorite={toggleFavorite} isFavorite={isFavorite}/>} />
          </Routes>
        </div>
      </main>
    </div>
  )
}
