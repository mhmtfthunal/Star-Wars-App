const BASE_URL = 'https://swapi.info/api'

export type Starship = {
  name: string
  model: string
  passengers: string
  max_atmosphering_speed: string
  manufacturer: string
  crew: string
  cargo_capacity: string
  url: string
}

const parseResponse = async <T>(response: Response) => {
  if (!response.ok) {
    const message = await response.text()
    throw new Error(message || `Request failed with ${response.status}`)
  }

  return response.json() as Promise<T>
}

export const fetchStarships = async (signal?: AbortSignal) => {
  const response = await fetch(`${BASE_URL}/starships`, { signal })
  return parseResponse<Starship[]>(response)
}

export const fetchStarship = async (id: string, signal?: AbortSignal) => {
  const response = await fetch(`${BASE_URL}/starships/${id}`, { signal })
  return parseResponse<Starship>(response)
}

export const getStarshipId = (url: string) =>
  url.split('/').filter(Boolean).pop() ?? ''
