import { FormEvent, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { fetchStarships, getStarshipId, type Starship } from '../api/swapi'
import { formatValue } from '../utils/format'

const PAGE_SIZE = 9

const StarshipListPage = () => {
  const [searchInput, setSearchInput] = useState('')
  const [query, setQuery] = useState('')
  const [starships, setStarships] = useState<Starship[]>([])
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle')
  const [error, setError] = useState('')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  useEffect(() => {
    const controller = new AbortController()
    setStatus('loading')
    setError('')

    fetchStarships(controller.signal)
      .then((data) => {
        setStarships(data)
        setStatus('idle')
      })
      .catch((err: Error) => {
        if (err.name === 'AbortError') {
          return
        }
        setError('Starship list could not be loaded.')
        setStatus('error')
      })

    return () => controller.abort()
  }, [])

  useEffect(() => {
    setVisibleCount(PAGE_SIZE)
  }, [query])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setQuery(searchInput.trim())
  }

  const handleClear = () => {
    setSearchInput('')
    setQuery('')
  }

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + PAGE_SIZE)
  }

  const filteredStarships = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    if (!normalizedQuery) {
      return starships
    }

    return starships.filter((starship) => {
      const name = starship.name.toLowerCase()
      const model = starship.model.toLowerCase()
      return (
        name.includes(normalizedQuery) || model.includes(normalizedQuery)
      )
    })
  }, [query, starships])

  const visibleStarships = filteredStarships.slice(0, visibleCount)
  const hasResults = visibleStarships.length > 0
  const isLoading = status === 'loading'
  const canLoadMore = visibleCount < filteredStarships.length

  return (
    <section>
      <form className="search-bar" onSubmit={handleSubmit}>
        <input
          className="search-input"
          type="search"
          placeholder="Search by name or model"
          value={searchInput}
          onChange={(event) => setSearchInput(event.target.value)}
        />
        <button className="button" type="submit" disabled={isLoading}>
          Search
        </button>
        <button
          className="button secondary"
          type="button"
          onClick={handleClear}
          disabled={isLoading && !query}
        >
          Clear
        </button>
      </form>

      {isLoading && <p className="status">Loading starships...</p>}
      {error && <p className="error">{error}</p>}

      {!isLoading && !error && filteredStarships.length === 0 && (
        <p className="status">No starships found.</p>
      )}

      {hasResults && (
        <ul className="starship-grid">
          {visibleStarships.map((starship) => {
            const id = getStarshipId(starship.url)
            return (
              <li className="starship-card" key={starship.url}>
                <Link to={`/starships/${id}`}>
                  <h3>{starship.name}</h3>
                  <p className="starship-meta">
                    <strong>Model:</strong> {starship.model}
                  </p>
                  <p className="starship-meta">
                    <strong>Max Atmosphering Speed:</strong>{' '}
                    {formatValue(starship.max_atmosphering_speed)}
                  </p>
                </Link>
              </li>
            )
          })}
        </ul>
      )}

      {canLoadMore && hasResults && (
        <div className="list-footer">
          <button
            className="button"
            type="button"
            onClick={handleLoadMore}
            disabled={isLoading}
          >
            Load More
          </button>
        </div>
      )}
    </section>
  )
}

export default StarshipListPage
