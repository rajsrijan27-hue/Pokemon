import { useEffect, useState } from 'react'
import { X, Heart, Ruler, Weight, Sparkles } from 'lucide-react'
import { getPokemon, getPokemonSpecies } from '../api/pokemon'
import { artwork, getStatLabel, padId, titleCase, typeColors } from '../utils/pokemon'

export default function PokemonModal({ pokemon: initialPokemon, onClose, onFavorite, isFavorite }) {
  const [pokemon, setPokemon] = useState(initialPokemon)
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    let active = true
    const load = async () => {
      if (!initialPokemon?.id) return
      setLoading(true)
      try {
        const [full, species] = await Promise.all([
          getPokemon(initialPokemon.id),
          getPokemonSpecies(initialPokemon.id),
        ])
        const entry = species.flavor_text_entries?.find((item) => item.language.name === 'en')
        if (active) {
          setPokemon(full)
          setDescription(entry?.flavor_text?.replace(/[\n\f]/g, ' ') || 'A fascinating Pokémon waiting to be discovered.')
        }
      } catch {
        if (active) setDescription('Explore this Pokémon and discover its unique characteristics.')
      } finally {
        if (active) setLoading(false)
      }
    }
    load()
    return () => { active = false }
  }, [initialPokemon?.id])

  useEffect(() => {
    const onKey = (event) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  if (!pokemon) return null
  const primary = pokemon.types?.[0]?.type?.name || 'normal'
  const total = pokemon.stats?.reduce((sum, item) => sum + item.base_stat, 0) || 0

  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <section className="pokemon-modal" style={{ '--type-color': typeColors[primary] || '#9b8cff' }}>
        <button className="modal-close icon-button" onClick={onClose}><X size={20} /></button>
        <div className="modal-hero">
          <div className="modal-id">{padId(pokemon.id)} · {pokemon.types?.map((t) => t.type.name).join(' / ')}</div>
          <h2>{titleCase(pokemon.name)}</h2>
          <div className="modal-type-list">{pokemon.types?.map(({ type }) => <span key={type.name} className={`type-pill type-${type.name}`}>{type.name}</span>)}</div>
          <img src={artwork(pokemon)} alt={pokemon.name} />
          <div className="modal-hero-glow" />
        </div>
        <div className="modal-content">
          <div className="modal-section-heading"><div><Sparkles size={17} /> ABOUT</div><button className={`modal-favorite ${isFavorite(pokemon.id) ? 'favorited' : ''}`} onClick={() => onFavorite(pokemon)}><Heart size={16} fill={isFavorite(pokemon.id) ? 'currentColor' : 'none'} /> {isFavorite(pokemon.id) ? 'Saved' : 'Add to collection'}</button></div>
          <p className="pokemon-description">{loading ? 'Discovering details…' : description}</p>
          <div className="physical-stats">
            <div><Weight size={17} /><strong>{(pokemon.weight / 10).toFixed(1)} kg</strong><small>WEIGHT</small></div>
            <div><Ruler size={17} /><strong>{(pokemon.height / 10).toFixed(1)} m</strong><small>HEIGHT</small></div>
            <div><Sparkles size={17} /><strong>{total}</strong><small>BASE STATS</small></div>
          </div>
          <div className="stats-heading">Base stats <span>POWER PROFILE</span></div>
          <div className="stat-bars">
            {pokemon.stats?.map(({ stat, base_stat }) => (
              <div className="stat-row" key={stat.name}>
                <span>{getStatLabel(stat.name)}</span><b>{base_stat}</b>
                <div className="stat-track"><i style={{ width: `${Math.min(base_stat / 180 * 100, 100)}%` }} /></div>
              </div>
            ))}
          </div>
          <div className="ability-line"><span>ABILITIES</span>{pokemon.abilities?.map(({ ability }) => <b key={ability.name}>{titleCase(ability.name.replace('-', ' '))}</b>)}</div>
        </div>
      </section>
    </div>
  )
}
