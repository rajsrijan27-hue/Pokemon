import { useEffect, useState } from 'react'

const STORAGE_KEY = 'pokedex-explorer-favorites'

export function useFavorites() {
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites))
  }, [favorites])

  const toggleFavorite = (pokemon) => {
    setFavorites((current) =>
      current.some((item) => item.id === pokemon.id)
        ? current.filter((item) => item.id !== pokemon.id)
        : [...current, {
            id: pokemon.id,
            name: pokemon.name,
            image: pokemon.sprites?.other?.['official-artwork']?.front_default || pokemon.sprites?.front_default,
            types: pokemon.types?.map((t) => t.type.name) || [],
          }],
    )
  }

  const isFavorite = (id) => favorites.some((item) => item.id === id)
  return { favorites, toggleFavorite, isFavorite }
}
