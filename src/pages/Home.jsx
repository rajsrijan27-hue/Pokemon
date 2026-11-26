import { useEffect, useState } from 'react'
import { ArrowRight, Compass, Search, Sparkles, Trophy, Users, Zap } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { getPokemonPage } from '../api/pokemon'
import PokemonCard from '../components/PokemonCard'
import PokemonModal from '../components/PokemonModal'
import Loading from '../components/Loading'
import { titleCase } from '../utils/pokemon'

export default function Home({ favorites, toggleFavorite, isFavorite }) {
  const [featured, setFeatured] = useState([])
  const [selected, setSelected] = useState(null)
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    getPokemonPage(0, 8).then(({ pokemon }) => setFeatured(pokemon)).catch(() => {}).finally(() => setLoading(false))
  }, [])

  const submitSearch = (e) => {
    e.preventDefault()
    navigate(`/pokedex${query.trim() ? `?search=${encodeURIComponent(query.trim())}` : ''}`)
  }

  return (
    <>
      <section className="hero-panel">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> THE WORLD OF POKÉMON</div>
          <h1>Discover your<br /><span>next favorite.</span></h1>
          <p>Explore the ultimate Pokémon universe. Find your favorites, learn their stats, and build your dream collection.</p>
          <form className="hero-search" onSubmit={submitSearch}>
            <Search size={19} />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search Pokémon by name or ID..." />
            <button type="submit">Explore <ArrowRight size={16} /></button>
          </form>
          <div className="hero-highlights"><span><Sparkles size={15} /> 1000+ Pokémon</span><span><Zap size={15} /> 18 types</span><span><Trophy size={15} /> Your collection</span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-ring ring-one" /><div className="hero-ring ring-two" />
          <div className="hero-spark spark-one">✦</div><div className="hero-spark spark-two">✧</div>
          <div className="hero-orb"><img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png" alt="Pikachu" /></div>
          <div className="floating-chip chip-top"><span className="chip-icon">⚡</span><div><b>PIKACHU</b><small>Electric type</small></div></div>
          <div className="floating-chip chip-bottom"><div className="mini-avatar">✦</div><div><b>Ready, trainer?</b><small>Your adventure starts here</small></div></div>
          <div className="hero-number">025</div>
        </div>
        <div className="hero-bottom-glow" />
      </section>

      <section className="quick-stats">
        <div className="quick-stat"><div className="quick-icon purple"><Compass size={19} /></div><div><strong>1,000+</strong><span>Species to discover</span></div></div>
        <div className="quick-stat"><div className="quick-icon lime"><Zap size={19} /></div><div><strong>18</strong><span>Elemental types</span></div></div>
        <div className="quick-stat"><div className="quick-icon orange"><Users size={19} /></div><div><strong>{favorites.length}</strong><span>In your collection</span></div></div>
      </section>

      <section className="content-section">
        <div className="section-heading"><div><div className="section-kicker">A GREAT PLACE TO START</div><h2>Popular discoveries <span>✦</span></h2><p>Meet some fan-favorite Pokémon.</p></div><button className="text-link" onClick={() => navigate('/pokedex')}>View Pokédex <ArrowRight size={17} /></button></div>
        {loading ? <Loading /> : <div className="pokemon-grid featured-grid">{featured.map((pokemon) => <PokemonCard key={pokemon.id} pokemon={pokemon} onFavorite={toggleFavorite} isFavorite={isFavorite(pokemon.id)} onClick={() => setSelected(pokemon)} />)}</div>}
      </section>
      {selected && <PokemonModal pokemon={selected} onClose={() => setSelected(null)} onFavorite={toggleFavorite} isFavorite={isFavorite} />}
      <footer className="page-footer"><span>Made for curious trainers.</span><span>Data provided by <a href="https://pokeapi.co/" target="_blank" rel="noreferrer">PokéAPI</a></span></footer>
    </>
  )
}
