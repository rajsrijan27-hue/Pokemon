import { useEffect, useRef, useState } from 'react'
import { Heart, ArrowUpRight, Sparkles } from 'lucide-react'
import { artwork, padId, titleCase, typeColors } from '../utils/pokemon'

const moveNames = {
  fire: 'EMBER BURST!',
  water: 'AQUA JET!',
  electric: 'THUNDERBOLT!',
  grass: 'VINE WHIP!',
  ice: 'ICE BEAM!',
  fighting: 'POWER STRIKE!',
  poison: 'POISON JAB!',
  ground: 'EARTHQUAKE!',
  flying: 'WING ATTACK!',
  psychic: 'PSYCHIC BLAST!',
  bug: 'BUG BITE!',
  rock: 'ROCK THROW!',
  ghost: 'SHADOW BALL!',
  dragon: 'DRAGON CLAW!',
  dark: 'NIGHT SLASH!',
  steel: 'IRON TAIL!',
  fairy: 'DAZZLING GLEAM!',
  normal: 'QUICK ATTACK!',
}

export default function PokemonCard({ pokemon, onFavorite, isFavorite, onClick }) {
  const [attacking, setAttacking] = useState(false)
  const timer = useRef(null)
  const primary = pokemon.types?.[0]?.type?.name || 'normal'

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const playMove = (event) => {
    event?.stopPropagation?.()
    if (attacking) return
    setAttacking(true)
    timer.current = window.setTimeout(() => {
      setAttacking(false)
      onClick?.()
    }, 760)
  }

  return (
    <article
      className={`pokemon-card ${attacking ? 'pokemon-card-attacking' : ''}`}
      style={{ '--type-color': typeColors[primary] || '#9b8cff' }}
      onClick={playMove}
      tabIndex="0"
      onKeyDown={(e) => e.key === 'Enter' && playMove(e)}
      aria-label={`Play ${pokemon.name}'s move and view details`}
    >
      <div className="card-topline">
        <span className="pokemon-id">{padId(pokemon.id)}</span>
        <button className={`favorite-button ${isFavorite ? 'favorited' : ''}`} onClick={(e) => { e.stopPropagation(); onFavorite(pokemon) }} aria-label="Toggle favorite">
          <Heart size={17} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className="card-art-bg" />
      <div className="attack-ring" />
      <img className="pokemon-art" src={artwork(pokemon)} alt={pokemon.name} loading="lazy" />
      {attacking && <div className="move-callout"><Sparkles size={13} /> {moveNames[primary] || 'QUICK ATTACK!'}</div>}
      <div className="card-info">
        <h3>{titleCase(pokemon.name)}</h3>
        <div className="type-list">
          {pokemon.types?.map(({ type }) => <span key={type.name} className={`type-pill type-${type.name}`}>{type.name}</span>)}
        </div>
      </div>
      <button className="card-open" aria-label={`View ${pokemon.name}`} tabIndex="-1"><ArrowUpRight size={17} /></button>
    </article>
  )
}
