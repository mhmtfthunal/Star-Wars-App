import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { fetchStarship, type Starship } from '../api/swapi'
import { formatValue } from '../utils/format'

const StarshipDetailPage = () => {
  const { id } = useParams()
  const [starship, setStarship] = useState<Starship | null>(null)
  const [status, setStatus] = useState<'loading' | 'error' | 'ready'>(
    'loading'
  )
  const [error, setError] = useState('')

  useEffect(() => {
    if (!id) {
      setError('Starship id is missing.')
      setStatus('error')
      return
    }

    const controller = new AbortController()
    setStatus('loading')
    setError('')

    fetchStarship(id, controller.signal)
      .then((data) => {
        setStarship(data)
        setStatus('ready')
      })
      .catch((err: Error) => {
        if (err.name === 'AbortError') {
          return
        }
        setError('Starship details could not be loaded.')
        setStatus('error')
      })

    return () => controller.abort()
  }, [id])

  if (status === 'loading') {
    return <p className="status">Loading details...</p>
  }

  if (status === 'error' || !starship) {
    return (
      <div>
        <p className="error">{error}</p>
        <Link className="button secondary" to="/">
          Back to list
        </Link>
      </div>
    )
  }

  return (
    <section className="detail-card">
      <Link className="button secondary" to="/">
        Back to list
      </Link>
      <h2 className="detail-title">{starship.name}</h2>
      <div className="detail-grid">
        <div className="detail-item">
          <span>Model</span>
          <strong>{starship.model}</strong>
        </div>
        <div className="detail-item">
          <span>Passengers</span>
          <strong>{formatValue(starship.passengers)}</strong>
        </div>
        <div className="detail-item">
          <span>Max Atmosphering Speed</span>
          <strong>{formatValue(starship.max_atmosphering_speed)}</strong>
        </div>
        <div className="detail-item">
          <span>Manufacturer</span>
          <strong>{formatValue(starship.manufacturer)}</strong>
        </div>
        <div className="detail-item">
          <span>Crew</span>
          <strong>{formatValue(starship.crew)}</strong>
        </div>
        <div className="detail-item">
          <span>Cargo Capacity</span>
          <strong>{formatValue(starship.cargo_capacity)}</strong>
        </div>
      </div>
    </section>
  )
}

export default StarshipDetailPage
