export const typeColors = {
  normal: '#A8A77A', fire: '#F08030', water: '#6390F0', electric: '#F7D02C',
  grass: '#7AC74C', ice: '#96D9D6', fighting: '#C22E28', poison: '#A33EA1',
  ground: '#E2BF65', flying: '#A98FF3', psychic: '#F95587', bug: '#A6B91A',
  rock: '#B6A136', ghost: '#735797', dragon: '#6F35FC', dark: '#705746',
  steel: '#B7B7CE', fairy: '#D685AD',
}

export const artwork = (pokemon) =>
  pokemon?.sprites?.other?.['official-artwork']?.front_default ||
  pokemon?.sprites?.other?.home?.front_default ||
  pokemon?.sprites?.front_default ||
  ''

export const padId = (id) => `#${String(id).padStart(4, '0')}`

export const titleCase = (value = '') =>
  value.charAt(0).toUpperCase() + value.slice(1)

export const getStatLabel = (stat) => ({
  hp: 'HP',
  attack: 'ATK',
  defense: 'DEF',
  'special-attack': 'SP. ATK',
  'special-defense': 'SP. DEF',
  speed: 'SPD',
}[stat] || stat.toUpperCase())
