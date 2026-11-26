import { useEffect, useMemo, useState } from 'react'
import { ChevronDown, ChevronLeft, ChevronRight, Search, SlidersHorizontal, X } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { getPokemonPage } from '../api/pokemon'
import PokemonCard from '../components/PokemonCard'
import PokemonModal from '../components/PokemonModal'
import Loading from '../components/Loading'
import { titleCase } from '../utils/pokemon'

const types = ['all','normal','fire','water','electric','grass','ice','fighting','poison','ground','flying','psychic','bug','rock','ghost','dragon','dark','steel','fairy']

export default function Pokedex({ toggleFavorite, isFavorite }) {
  const [params, setParams] = useSearchParams()
  const [pokemon, setPokemon] = useState([])
  const [count, setCount] = useState(0)
  const [offset, setOffset] = useState(0)
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState(params.get('search') || '')
  const [type, setType] = useState('all')
  const [selected, setSelected] = useState(null)
  const [error, setError] = useState('')
  const limit = 24

  useEffect(() => {
    let active = true
    setLoading(true); setError('')
    getPokemonPage(offset, limit)
      .then((result) => { if (active) { setPokemon(result.pokemon); setCount(result.count) } })
      .catch(() => { if (active) setError('We could not reach PokéAPI. Please check your connection and try again.') })
      .finally(() => active && setLoading(false))
    return () => { active = false }
  }, [offset])

  useEffect(() => { setParams(search ? { search } : {}, { replace: true }) }, [search, setParams])

  const filtered = useMemo(() => pokemon.filter((p) => {
    const matchesName = p.name.includes(search.toLowerCase().trim()) || String(p.id) === search.trim().replace(/^#/, '')
    const matchesType = type === 'all' || p.types.some((t) => t.type.name === type)
    return matchesName && matchesType
  }), [pokemon, search, type])

  const page = Math.floor(offset / limit) + 1
  const totalPages = Math.ceil(count / limit)

  return (
    <>
      <div className="page-intro">
        <div><div className="section-kicker">THE COMPLETE COLLECTION</div><h1>Pokédex <span>directory</span></h1><p>Every Pokémon has a story. Find yours.</p></div>
        <div className="directory-count"><strong>{count.toLocaleString()}</strong><span>POKÉMON ENTRIES</span></div>
      </div>
      <div className="filter-panel">
        <div className="directory-search"><Search size={18} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name or Pokédex number..." />{search && <button onClick={() => setSearch('')}><X size={16}/></button>}</div>
        <div className="type-filter-label"><SlidersHorizontal size={16}/> FILTER TYPE</div>
        <div className="type-filters">{types.map((t) => <button key={t} onClick={() => setType(t)} className={`filter-chip ${type === t ? 'selected' : ''} ${t !== 'all' ? `filter-${t}` : ''}`}>{t === 'all' ? 'All types' : titleCase(t)}</button>)}</div>
      </div>
      <div className="results-line"><span>{search || type !== 'all' ? `${filtered.length} matching Pokémon on this page` : `Showing ${offset + 1}–${Math.min(offset + limit, count)} of ${count.toLocaleString()}`}</span><span className="results-note"><span className="live-dot"/> LIVE POKÉAPI DATA</span></div>
      {loading ? <Loading /> : error ? <div className="empty-state"><h3>Something went wrong</h3><p>{error}</p><button className="primary-button" onClick={() => setOffset(offset)}>Try again</button></div> : filtered.length ? <div className="pokemon-grid">{filtered.map((p) => <PokemonCard key={p.id} pokemon={p} onFavorite={toggleFavorite} isFavorite={isFavorite(p.id)} onClick={() => setSelected(p)} />)}</div> : <div className="empty-state"><div className="empty-emoji">🔎</div><h3>No Pokémon found</h3><p>Try another name or choose a different type filter.</p><button className="primary-button" onClick={() => {setSearch('');setType('all')}}>Clear filters</button></div>}
      {!loading && !error && <div className="pagination"><button disabled={offset === 0} onClick={() => {setOffset(Math.max(0, offset - limit));window.scrollTo({top:0,behavior:'smooth'})}}><ChevronLeft size={17}/> Previous</button><span>Page <b>{page}</b> of {totalPages}</span><button disabled={offset + limit >= count} onClick={() => {setOffset(offset + limit);window.scrollTo({top:0,behavior:'smooth'})}}>Next <ChevronRight size={17}/></button></div>}
      {selected && <PokemonModal pokemon={selected} onClose={() => setSelected(null)} onFavorite={toggleFavorite} isFavorite={isFavorite} />}
      <footer className="page-footer"><span>Made for curious trainers.</span><span>Data provided by <a href="https://pokeapi.co/" target="_blank" rel="noreferrer">PokéAPI</a></span></footer>
    </>
  )
}
