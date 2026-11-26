import { Heart, ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import PokemonCard from '../components/PokemonCard'
import PokemonModal from '../components/PokemonModal'

export default function Favorites({ favorites, toggleFavorite, isFavorite }) {
  const [selected, setSelected] = useState(null)
  const navigate = useNavigate()

  const openFavorite = async (item) => {
    // Fetch full details through the same public PokéAPI endpoint.
    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${item.id}`)
      if (response.ok) setSelected(await response.json())
    } catch { /* The saved card remains available if the API is offline. */ }
  }

  return (
    <>
      <div className="page-intro">
        <div><div className="section-kicker">YOUR PERSONAL COLLECTION</div><h1>My <span>favorites</span></h1><p>The Pokémon you've chosen to keep close.</p></div>
        <div className="directory-count"><strong>{favorites.length}</strong><span>SAVED POKÉMON</span></div>
      </div>
      {favorites.length ? <div className="pokemon-grid">{favorites.map((item) => {
        const pokemon = { id: item.id, name: item.name, sprites: { other: { 'official-artwork': { front_default: item.image } } }, types: item.types.map((name) => ({type:{name}})) }
        return <PokemonCard key={item.id} pokemon={pokemon} onFavorite={toggleFavorite} isFavorite={isFavorite(item.id)} onClick={() => openFavorite(item)} />
      })}</div> : <div className="empty-state favorites-empty"><div className="empty-emoji"><Heart size={34}/></div><h3>Your collection is waiting</h3><p>Tap the heart on any Pokémon card to save it here.</p><button className="primary-button" onClick={() => navigate('/pokedex')}>Explore Pokémon <ArrowRight size={17}/></button></div>}
      {selected && <PokemonModal pokemon={selected} onClose={() => setSelected(null)} onFavorite={toggleFavorite} isFavorite={isFavorite} />}
      <footer className="page-footer"><span>Made for curious trainers.</span><span>Data provided by <a href="https://pokeapi.co/" target="_blank" rel="noreferrer">PokéAPI</a></span></footer>
    </>
  )
}
