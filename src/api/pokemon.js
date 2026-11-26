import axios from 'axios'

const api = axios.create({
  baseURL: 'https://pokeapi.co/api/v2',
  timeout: 12000,
})

export const getPokemonPage = async (offset = 0, limit = 24) => {
  const { data } = await api.get(`/pokemon?offset=${offset}&limit=${limit}`)
  const results = await Promise.all(
    data.results.map(async (item) => {
      const response = await api.get(`/pokemon/${item.name}`)
      return response.data
    }),
  )
  return { pokemon: results, count: data.count }
}

export const getPokemon = async (nameOrId) => {
  const { data } = await api.get(`/pokemon/${nameOrId}`)
  return data
}

export const getPokemonByType = async (type) => {
  const { data } = await api.get(`/type/${type}`)
  return data.pokemon.slice(0, 80).map((entry) => entry.pokemon)
}

export const getPokemonSpecies = async (id) => {
  const { data } = await api.get(`/pokemon-species/${id}`)
  return data
}

export const getEvolutionChain = async (url) => {
  const { data } = await axios.get(url)
  return data
}
